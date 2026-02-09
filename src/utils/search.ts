/**
 * Search utilities for FeatherFind
 * Provides partial text matching for bird sightings
 */

import type { BirdSighting } from '../types/sighting';

export interface SearchResult {
  sighting: BirdSighting;
  matchedField: 'birdName' | 'location' | 'both';
  score: number;
}

/**
 * Search sightings by partial text match on bird name and location
 * Returns results sorted by relevance score
 */
export function searchSightings(
  sightings: BirdSighting[],
  query: string
): SearchResult[] {
  if (!query.trim()) {
    return [];
  }

  const normalizedQuery = query.toLowerCase().trim();
  const results: SearchResult[] = [];

  for (const sighting of sightings) {
    const nameMatch = sighting.birdName.toLowerCase().includes(normalizedQuery);
    const locationMatch = sighting.location.toLowerCase().includes(normalizedQuery);

    if (nameMatch || locationMatch) {
      let matchedField: SearchResult['matchedField'];
      let score = 0;

      if (nameMatch && locationMatch) {
        matchedField = 'both';
        score = 3;
      } else if (nameMatch) {
        matchedField = 'birdName';
        score = 2;
        // Boost score if query matches start of name
        if (sighting.birdName.toLowerCase().startsWith(normalizedQuery)) {
          score += 1;
        }
      } else {
        matchedField = 'location';
        score = 1;
      }

      results.push({
        sighting,
        matchedField,
        score,
      });
    }
  }

  // Sort by score descending, then by date descending
  return results.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return new Date(b.sighting.date).getTime() - new Date(a.sighting.date).getTime();
  });
}

/**
 * Highlight matching text in a string
 */
export function highlightMatch(text: string, query: string): string {
  if (!query.trim()) return text;
  
  const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
