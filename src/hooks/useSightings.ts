/**
 * Sightings hook for FeatherFind
 * Manages bird sighting state and localStorage persistence
 */

import { useState, useCallback, useEffect } from 'react';
import type { BirdSighting, SightingFormData, Coordinates } from '../types/sighting';
import { useAuth } from '../auth';
import * as storage from '../utils/storage';

export interface UseSightingsReturn {
  sightings: BirdSighting[];
  isLoading: boolean;
  addSighting: (data: SightingFormData, coordinates: Coordinates) => BirdSighting;
  updateSighting: (id: string, data: Partial<SightingFormData>) => void;
  deleteSighting: (id: string) => void;
  getSightingById: (id: string) => BirdSighting | undefined;
}

export function useSightings(): UseSightingsReturn {
  const { user } = useAuth();
  const [sightings, setSightings] = useState<BirdSighting[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load sightings from storage on mount or when user changes
  useEffect(() => {
    if (user) {
      const stored = storage.getSightings(user.id);
      setSightings(stored);
    } else {
      setSightings([]);
    }
    setIsLoading(false);
  }, [user]);

  const addSighting = useCallback(
    (data: SightingFormData, coordinates: Coordinates): BirdSighting => {
      if (!user) {
        throw new Error('User must be authenticated to add sightings');
      }

      const now = new Date().toISOString();
      const newSighting: BirdSighting = {
        id: storage.generateId(),
        birdName: data.birdName,
        location: data.location,
        date: data.date,
        coordinates,
        userId: user.id,
        createdAt: now,
        updatedAt: now,
      };

      const updated = storage.addSighting(user.id, newSighting);
      setSightings(updated);
      return newSighting;
    },
    [user]
  );

  const updateSighting = useCallback(
    (id: string, data: Partial<SightingFormData>): void => {
      if (!user) return;

      const existing = sightings.find((s) => s.id === id);
      if (!existing) return;

      const updatedSighting: BirdSighting = {
        ...existing,
        ...data,
        updatedAt: new Date().toISOString(),
      };

      const updated = storage.updateSighting(user.id, updatedSighting);
      setSightings(updated);
    },
    [user, sightings]
  );

  const deleteSighting = useCallback(
    (id: string): void => {
      if (!user) return;
      const updated = storage.deleteSighting(user.id, id);
      setSightings(updated);
    },
    [user]
  );

  const getSightingById = useCallback(
    (id: string): BirdSighting | undefined => {
      return sightings.find((s) => s.id === id);
    },
    [sightings]
  );

  return {
    sightings,
    isLoading,
    addSighting,
    updateSighting,
    deleteSighting,
    getSightingById,
  };
}

export default useSightings;
