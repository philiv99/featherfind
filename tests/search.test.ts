/**
 * Tests for search utilities
 */
import { describe, it, expect } from 'vitest';
import { searchSightings, highlightMatch } from '../src/utils/search';
import type { BirdSighting } from '../src/types/sighting';

const mockSightings: BirdSighting[] = [
  {
    id: '1',
    birdName: 'American Robin',
    location: 'Central Park, New York',
    date: '2026-02-01',
    coordinates: { lng: -73.968285, lat: 40.785091 },
    userId: 'user1',
    createdAt: '2026-02-01T10:00:00Z',
    updatedAt: '2026-02-01T10:00:00Z',
  },
  {
    id: '2',
    birdName: 'Blue Jay',
    location: 'Golden Gate Park, San Francisco',
    date: '2026-02-02',
    coordinates: { lng: -122.4869, lat: 37.7694 },
    userId: 'user1',
    createdAt: '2026-02-02T10:00:00Z',
    updatedAt: '2026-02-02T10:00:00Z',
  },
  {
    id: '3',
    birdName: 'Northern Cardinal',
    location: 'Central Park, New York',
    date: '2026-02-03',
    coordinates: { lng: -73.968285, lat: 40.785091 },
    userId: 'user1',
    createdAt: '2026-02-03T10:00:00Z',
    updatedAt: '2026-02-03T10:00:00Z',
  },
  {
    id: '4',
    birdName: 'American Goldfinch',
    location: 'Riverside Park, New York',
    date: '2026-02-04',
    coordinates: { lng: -73.9857, lat: 40.8010 },
    userId: 'user1',
    createdAt: '2026-02-04T10:00:00Z',
    updatedAt: '2026-02-04T10:00:00Z',
  },
];

describe('searchSightings', () => {
  it('returns empty array for empty query', () => {
    const results = searchSightings(mockSightings, '');
    expect(results).toHaveLength(0);
  });

  it('returns empty array for whitespace query', () => {
    const results = searchSightings(mockSightings, '   ');
    expect(results).toHaveLength(0);
  });

  it('finds birds by partial name match', () => {
    const results = searchSightings(mockSightings, 'robin');
    expect(results).toHaveLength(1);
    expect(results[0].sighting.birdName).toBe('American Robin');
    expect(results[0].matchedField).toBe('birdName');
  });

  it('finds birds by partial location match', () => {
    const results = searchSightings(mockSightings, 'golden');
    expect(results).toHaveLength(1);
    expect(results[0].sighting.location).toContain('Golden Gate');
    expect(results[0].matchedField).toBe('location');
  });

  it('finds multiple birds matching query', () => {
    const results = searchSightings(mockSightings, 'american');
    expect(results).toHaveLength(2);
    expect(results.map(r => r.sighting.birdName)).toContain('American Robin');
    expect(results.map(r => r.sighting.birdName)).toContain('American Goldfinch');
  });

  it('finds birds by location and returns multiple', () => {
    const results = searchSightings(mockSightings, 'Central Park');
    expect(results).toHaveLength(2);
    expect(results[0].matchedField).toBe('location');
  });

  it('marks as "both" when query matches name and location', () => {
    // Create a sighting where both name and location contain "park"
    const sightingsWithPark: BirdSighting[] = [
      {
        id: '5',
        birdName: 'Park Sparrow',
        location: 'City Park',
        date: '2026-02-05',
        coordinates: { lng: -100, lat: 40 },
        userId: 'user1',
        createdAt: '2026-02-05T10:00:00Z',
        updatedAt: '2026-02-05T10:00:00Z',
      },
    ];
    
    const results = searchSightings(sightingsWithPark, 'park');
    expect(results).toHaveLength(1);
    expect(results[0].matchedField).toBe('both');
    expect(results[0].score).toBe(3);
  });

  it('is case-insensitive', () => {
    const results1 = searchSightings(mockSightings, 'ROBIN');
    const results2 = searchSightings(mockSightings, 'robin');
    const results3 = searchSightings(mockSightings, 'RoBiN');
    
    expect(results1).toHaveLength(1);
    expect(results2).toHaveLength(1);
    expect(results3).toHaveLength(1);
  });

  it('sorts by score then by date', () => {
    const results = searchSightings(mockSightings, 'american');
    // Both should match by name with similar scores
    // More recent one should come first if scores are equal
    expect(results[0].sighting.date).toBe('2026-02-04'); // Goldfinch is newer
  });

  it('boosts score for prefix matches', () => {
    const sightings: BirdSighting[] = [
      {
        id: '1',
        birdName: 'Blue Jay',
        location: 'Test',
        date: '2026-02-01',
        coordinates: { lng: -100, lat: 40 },
        userId: 'user1',
        createdAt: '2026-02-01T10:00:00Z',
        updatedAt: '2026-02-01T10:00:00Z',
      },
      {
        id: '2',
        birdName: 'Scrub Blue Jay',
        location: 'Test',
        date: '2026-02-01',
        coordinates: { lng: -100, lat: 40 },
        userId: 'user1',
        createdAt: '2026-02-01T10:00:00Z',
        updatedAt: '2026-02-01T10:00:00Z',
      },
    ];
    
    const results = searchSightings(sightings, 'blue');
    // "Blue Jay" starts with "blue" so should have higher score
    expect(results[0].sighting.birdName).toBe('Blue Jay');
  });
});

describe('highlightMatch', () => {
  it('wraps matching text in mark tags', () => {
    const result = highlightMatch('American Robin', 'robin');
    expect(result).toBe('American <mark>Robin</mark>');
  });

  it('handles case-insensitive highlighting', () => {
    const result = highlightMatch('Central Park', 'CENTRAL');
    expect(result).toBe('<mark>Central</mark> Park');
  });

  it('returns original text for empty query', () => {
    const result = highlightMatch('American Robin', '');
    expect(result).toBe('American Robin');
  });

  it('highlights multiple occurrences', () => {
    const result = highlightMatch('Park near the park', 'park');
    expect(result).toBe('<mark>Park</mark> near the <mark>park</mark>');
  });

  it('handles special regex characters safely', () => {
    const result = highlightMatch('Test (with) parens', '(with)');
    expect(result).toBe('Test <mark>(with)</mark> parens');
  });
});
