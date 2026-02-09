/**
 * Storage utilities for FeatherFind
 * All localStorage keys are prefixed with 'featherfind:'
 */

import type { BirdSighting } from '../types/sighting';

const STORAGE_PREFIX = 'featherfind:';
const SIGHTINGS_KEY = `${STORAGE_PREFIX}sightings`;

export function getSightings(userId: string): BirdSighting[] {
  try {
    const key = `${SIGHTINGS_KEY}:${userId}`;
    const stored = localStorage.getItem(key);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch {
    console.error('Failed to parse sightings from storage');
    return [];
  }
}

export function saveSightings(userId: string, sightings: BirdSighting[]): void {
  try {
    const key = `${SIGHTINGS_KEY}:${userId}`;
    localStorage.setItem(key, JSON.stringify(sightings));
  } catch (error) {
    console.error('Failed to save sightings to storage:', error);
  }
}

export function addSighting(userId: string, sighting: BirdSighting): BirdSighting[] {
  const sightings = getSightings(userId);
  const updated = [...sightings, sighting];
  saveSightings(userId, updated);
  return updated;
}

export function updateSighting(userId: string, sighting: BirdSighting): BirdSighting[] {
  const sightings = getSightings(userId);
  const updated = sightings.map((s) => 
    s.id === sighting.id ? { ...sighting, updatedAt: new Date().toISOString() } : s
  );
  saveSightings(userId, updated);
  return updated;
}

export function deleteSighting(userId: string, sightingId: string): BirdSighting[] {
  const sightings = getSightings(userId);
  const updated = sightings.filter((s) => s.id !== sightingId);
  saveSightings(userId, updated);
  return updated;
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}
