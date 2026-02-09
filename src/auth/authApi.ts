/**
 * Auth API client for CopilotSdk.Api
 */

import type { User, LoginCredentials, RegisterData, AuthResponse } from '../types/user';

const API_BASE_URL = import.meta.env.VITE_AUTH_API_URL || 'http://localhost:5139';

class AuthApi {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    // Add user ID header if available
    const userId = localStorage.getItem('featherfind:userId');
    if (userId) {
      (headers as Record<string, string>)['X-User-Id'] = userId;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Request failed' }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/api/users/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    if (response.success && response.user) {
      this.storeUser(response.user);
    }

    return response;
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/api/users/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    if (response.success && response.user) {
      this.storeUser(response.user);
    }

    return response;
  }

  async getCurrentUser(): Promise<User | null> {
    const userId = localStorage.getItem('featherfind:userId');
    if (!userId) return null;

    try {
      const response = await this.request<{ user: User }>('/api/users/me');
      return response.user;
    } catch {
      this.clearStoredUser();
      return null;
    }
  }

  async validateSession(): Promise<User | null> {
    const storedUser = this.getStoredUser();
    if (!storedUser) return null;

    try {
      const user = await this.getCurrentUser();
      if (user) {
        this.storeUser(user);
        return user;
      }
    } catch {
      this.clearStoredUser();
    }

    return null;
  }

  logout(): void {
    this.clearStoredUser();
  }

  private storeUser(user: User): void {
    localStorage.setItem('featherfind:user', JSON.stringify(user));
    localStorage.setItem('featherfind:userId', user.id);
  }

  getStoredUser(): User | null {
    const stored = localStorage.getItem('featherfind:user');
    if (!stored) return null;
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  }

  private clearStoredUser(): void {
    localStorage.removeItem('featherfind:user');
    localStorage.removeItem('featherfind:userId');
  }
}

export const authApi = new AuthApi();
export default authApi;
