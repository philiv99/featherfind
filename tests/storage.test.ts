/**
 * Tests for storage utilities
 */
import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as storage from '../src/utils/storage';
import type { BirdSighting } from '../src/types/sighting';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: vi.fn((key: string) => store[key] || null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value;
    }),
    removeItem: vi.fn((key: string) => {
      delete store[key];
    }),
    clear: vi.fn(() => {
      store = {};
    }),
  };
})();

Object.defineProperty(global, 'localStorage', {
  value: localStorageMock,
});

const mockSighting: BirdSighting = {
  id: 'test-1',
  birdName: 'American Robin',
  location: 'Central Park',
  date: '2026-02-01',
  coordinates: { lng: -73.968285, lat: 40.785091 },
  userId: 'user123',
  createdAt: '2026-02-01T10:00:00Z',
  updatedAt: '2026-02-01T10:00:00Z',
};

describe('storage utilities', () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  describe('getSightings', () => {
    it('returns empty array when no sightings stored', () => {
      const result = storage.getSightings('user123');
      expect(result).toEqual([]);
    });

    it('returns stored sightings for user', () => {
      localStorageMock.setItem(
        'featherfind:sightings:user123',
        JSON.stringify([mockSighting])
      );
      
      const result = storage.getSightings('user123');
      expect(result).toHaveLength(1);
      expect(result[0].birdName).toBe('American Robin');
    });

    it('returns empty array for invalid JSON', () => {
      localStorageMock.setItem('featherfind:sightings:user123', 'invalid json');
      
      const result = storage.getSightings('user123');
      expect(result).toEqual([]);
    });

    it('isolates sightings by user ID', () => {
      localStorageMock.setItem(
        'featherfind:sightings:user123',
        JSON.stringify([mockSighting])
      );
      
      const result = storage.getSightings('user456');
      expect(result).toEqual([]);
    });
  });

  describe('saveSightings', () => {
    it('saves sightings to localStorage', () => {
      storage.saveSightings('user123', [mockSighting]);
      
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'featherfind:sightings:user123',
        JSON.stringify([mockSighting])
      );
    });
  });

  describe('addSighting', () => {
    it('adds sighting to existing list', () => {
      localStorageMock.setItem(
        'featherfind:sightings:user123',
        JSON.stringify([mockSighting])
      );
      
      const newSighting: BirdSighting = {
        ...mockSighting,
        id: 'test-2',
        birdName: 'Blue Jay',
      };
      
      const result = storage.addSighting('user123', newSighting);
      expect(result).toHaveLength(2);
      expect(result[1].birdName).toBe('Blue Jay');
    });

    it('creates new list if none exists', () => {
      const result = storage.addSighting('user123', mockSighting);
      expect(result).toHaveLength(1);
      expect(result[0].birdName).toBe('American Robin');
    });
  });

  describe('updateSighting', () => {
    it('updates existing sighting', () => {
      localStorageMock.setItem(
        'featherfind:sightings:user123',
        JSON.stringify([mockSighting])
      );
      
      const updated: BirdSighting = {
        ...mockSighting,
        birdName: 'Updated Robin',
      };
      
      const result = storage.updateSighting('user123', updated);
      expect(result[0].birdName).toBe('Updated Robin');
    });

    it('preserves other sightings', () => {
      const sightings = [
        mockSighting,
        { ...mockSighting, id: 'test-2', birdName: 'Blue Jay' },
      ];
      localStorageMock.setItem(
        'featherfind:sightings:user123',
        JSON.stringify(sightings)
      );
      
      const updated: BirdSighting = {
        ...mockSighting,
        birdName: 'Updated Robin',
      };
      
      const result = storage.updateSighting('user123', updated);
      expect(result).toHaveLength(2);
      expect(result[1].birdName).toBe('Blue Jay');
    });
  });

  describe('deleteSighting', () => {
    it('removes sighting by ID', () => {
      const sightings = [
        mockSighting,
        { ...mockSighting, id: 'test-2', birdName: 'Blue Jay' },
      ];
      localStorageMock.setItem(
        'featherfind:sightings:user123',
        JSON.stringify(sightings)
      );
      
      const result = storage.deleteSighting('user123', 'test-1');
      expect(result).toHaveLength(1);
      expect(result[0].birdName).toBe('Blue Jay');
    });

    it('returns unchanged list if ID not found', () => {
      localStorageMock.setItem(
        'featherfind:sightings:user123',
        JSON.stringify([mockSighting])
      );
      
      const result = storage.deleteSighting('user123', 'nonexistent');
      expect(result).toHaveLength(1);
    });
  });

  describe('generateId', () => {
    it('generates unique IDs', () => {
      const id1 = storage.generateId();
      const id2 = storage.generateId();
      
      expect(id1).not.toBe(id2);
    });

    it('generates IDs with timestamp prefix', () => {
      const id = storage.generateId();
      const parts = id.split('-');
      
      expect(parts).toHaveLength(2);
      expect(Number(parts[0])).toBeGreaterThan(0);
    });
  });
});
