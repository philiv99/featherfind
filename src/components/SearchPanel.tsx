/**
 * Search Panel for FeatherFind
 * Allows searching bird sightings by name or location
 */

import { useState, useMemo } from 'react';
import type { BirdSighting } from '../types/sighting';
import { searchSightings, highlightMatch } from '../utils/search';
import styles from './SearchPanel.module.css';

interface SearchPanelProps {
  sightings: BirdSighting[];
  onSelectSighting: (sighting: BirdSighting) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function SearchPanel({
  sightings,
  onSelectSighting,
  isOpen,
  onToggle,
}: SearchPanelProps) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    return searchSightings(sightings, query);
  }, [sightings, query]);

  const handleSelect = (sighting: BirdSighting) => {
    onSelectSighting(sighting);
    setQuery('');
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className={`${styles.panel} ${isOpen ? styles.open : ''}`}>
      <button 
        className={styles.toggleBtn}
        onClick={onToggle}
        aria-label={isOpen ? 'Close search panel' : 'Open search panel'}
      >
        🔍
      </button>

      {isOpen && (
        <div className={styles.content}>
          <h3 className={styles.title}>Find Sightings</h3>
          
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by bird name or location..."
            className={styles.searchInput}
            autoFocus
          />

          <div className={styles.stats}>
            {sightings.length} total sightings
            {query && ` • ${results.length} matches`}
          </div>

          <div className={styles.results}>
            {query && results.length === 0 && (
              <p className={styles.noResults}>No sightings found</p>
            )}

            {results.map(({ sighting, matchedField }) => (
              <button
                key={sighting.id}
                className={styles.resultItem}
                onClick={() => handleSelect(sighting)}
              >
                <div className={styles.birdName}>
                  <span
                    dangerouslySetInnerHTML={{
                      __html: matchedField === 'birdName' || matchedField === 'both'
                        ? highlightMatch(sighting.birdName, query)
                        : sighting.birdName,
                    }}
                  />
                  <span className={styles.birdIcon}>🐦</span>
                </div>
                <div className={styles.location}>
                  📍{' '}
                  <span
                    dangerouslySetInnerHTML={{
                      __html: matchedField === 'location' || matchedField === 'both'
                        ? highlightMatch(sighting.location, query)
                        : sighting.location,
                    }}
                  />
                </div>
                <div className={styles.date}>
                  📅 {formatDate(sighting.date)}
                </div>
              </button>
            ))}

            {!query && sightings.length > 0 && (
              <div className={styles.allSightings}>
                <p className={styles.hint}>
                  Start typing to search, or browse all:
                </p>
                {sightings.slice(0, 10).map((sighting) => (
                  <button
                    key={sighting.id}
                    className={styles.resultItem}
                    onClick={() => handleSelect(sighting)}
                  >
                    <div className={styles.birdName}>
                      {sighting.birdName}
                      <span className={styles.birdIcon}>🐦</span>
                    </div>
                    <div className={styles.location}>
                      📍 {sighting.location}
                    </div>
                    <div className={styles.date}>
                      📅 {formatDate(sighting.date)}
                    </div>
                  </button>
                ))}
                {sightings.length > 10 && (
                  <p className={styles.more}>
                    +{sightings.length - 10} more sightings
                  </p>
                )}
              </div>
            )}

            {!query && sightings.length === 0 && (
              <p className={styles.noResults}>
                No sightings yet. Right-click on the map to add one!
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchPanel;
