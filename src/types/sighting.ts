/**
 * Bird Sighting data types for FeatherFind
 */

export interface Coordinates {
  lng: number;
  lat: number;
}

export interface BirdSighting {
  id: string;
  birdName: string;
  location: string;
  date: string; // ISO date string
  coordinates: Coordinates;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface SightingFormData {
  birdName: string;
  location: string;
  date: string;
}

export interface SearchFilters {
  query: string;
}
