/**
 * Map View for FeatherFind
 * Main Mapbox-powered map component with sighting markers
 */

import { useRef, useEffect, useState, useCallback } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import type { BirdSighting, Coordinates, SightingFormData } from '../types/sighting';
import { SightingModal } from './SightingModal';
import { SearchPanel } from './SearchPanel';
import { useSightings } from '../hooks';
import { useAuth } from '../auth';
import styles from './MapView.module.css';

// Mapbox access token - should be set in environment
const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || '';

interface ContextMenuState {
  isOpen: boolean;
  x: number;
  y: number;
  coordinates: Coordinates | null;
}

export function MapView() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<Map<string, mapboxgl.Marker>>(new Map());
  const popupRef = useRef<mapboxgl.Popup | null>(null);

  const { user, logout } = useAuth();
  const { sightings, addSighting } = useSightings();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingCoordinates, setPendingCoordinates] = useState<Coordinates | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({
    isOpen: false,
    x: 0,
    y: 0,
    coordinates: null,
  });

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    if (!MAPBOX_TOKEN) {
      console.error('Mapbox token not set. Please set VITE_MAPBOX_TOKEN in your .env file.');
      return;
    }

    mapboxgl.accessToken = MAPBOX_TOKEN;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/outdoors-v12',
      center: [-98.5795, 39.8283], // Center of USA
      zoom: 4,
    });

    // Add navigation controls
    map.current.addControl(new mapboxgl.NavigationControl(), 'bottom-right');

    // Handle right-click for context menu
    map.current.on('contextmenu', (e) => {
      e.preventDefault();
      const { lngLat, point } = e;
      
      setContextMenu({
        isOpen: true,
        x: point.x,
        y: point.y,
        coordinates: { lng: lngLat.lng, lat: lngLat.lat },
      });
    });

    // Close context menu on map click
    map.current.on('click', () => {
      setContextMenu((prev) => ({ ...prev, isOpen: false }));
    });

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  // Update markers when sightings change
  useEffect(() => {
    if (!map.current) return;

    // Remove old markers that no longer exist
    markersRef.current.forEach((marker, id) => {
      if (!sightings.find((s) => s.id === id)) {
        marker.remove();
        markersRef.current.delete(id);
      }
    });

    // Add or update markers
    sightings.forEach((sighting) => {
      if (!markersRef.current.has(sighting.id)) {
        // Create custom marker element
        const el = document.createElement('div');
        el.className = styles.marker;
        el.innerHTML = '🐦';
        el.title = sighting.birdName;

        const marker = new mapboxgl.Marker({
          element: el,
          anchor: 'bottom',
        })
          .setLngLat([sighting.coordinates.lng, sighting.coordinates.lat])
          .addTo(map.current!);

        // Add click handler for popup
        el.addEventListener('click', () => {
          showSightingPopup(sighting);
        });

        markersRef.current.set(sighting.id, marker);
      }
    });
  }, [sightings]);

  const showSightingPopup = useCallback((sighting: BirdSighting) => {
    if (!map.current) return;

    // Close any existing popup
    popupRef.current?.remove();

    const formattedDate = new Date(sighting.date).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    popupRef.current = new mapboxgl.Popup({
      closeOnClick: false,
      offset: 25,
    })
      .setLngLat([sighting.coordinates.lng, sighting.coordinates.lat])
      .setHTML(`
        <div class="${styles.popup}">
          <h3>${sighting.birdName} 🐦</h3>
          <p><strong>📍 Location:</strong> ${sighting.location}</p>
          <p><strong>📅 Date:</strong> ${formattedDate}</p>
        </div>
      `)
      .addTo(map.current);
  }, []);

  const handleContextMenuAdd = () => {
    if (contextMenu.coordinates) {
      setPendingCoordinates(contextMenu.coordinates);
      setIsModalOpen(true);
    }
    setContextMenu((prev) => ({ ...prev, isOpen: false }));
  };

  const handleModalSubmit = (data: SightingFormData) => {
    if (pendingCoordinates) {
      addSighting(data, pendingCoordinates);
      setIsModalOpen(false);
      setPendingCoordinates(null);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setPendingCoordinates(null);
  };

  const handleSelectSighting = (sighting: BirdSighting) => {
    if (!map.current) return;

    // Fly to the sighting location
    map.current.flyTo({
      center: [sighting.coordinates.lng, sighting.coordinates.lat],
      zoom: 14,
      duration: 1500,
    });

    // Show popup after animation
    setTimeout(() => {
      showSightingPopup(sighting);
    }, 1500);

    // Close search panel on mobile
    if (window.innerWidth < 768) {
      setIsSearchOpen(false);
    }
  };

  // Close context menu on scroll/resize
  useEffect(() => {
    const closeMenu = () => setContextMenu((prev) => ({ ...prev, isOpen: false }));
    window.addEventListener('scroll', closeMenu);
    window.addEventListener('resize', closeMenu);
    return () => {
      window.removeEventListener('scroll', closeMenu);
      window.removeEventListener('resize', closeMenu);
    };
  }, []);

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <h1 className={styles.logo}>FeatherFind</h1>
        <div className={styles.userInfo}>
          <span className={styles.greeting}>Hello, {user?.displayName}</span>
          <button onClick={logout} className="btn-ghost">
            Logout
          </button>
        </div>
      </header>

      {/* Map container */}
      <div className={styles.mapWrapper}>
        <div ref={mapContainer} className={styles.map} />

        {!MAPBOX_TOKEN && (
          <div className={styles.noToken}>
            <h2>Mapbox Token Required</h2>
            <p>Please set <code>VITE_MAPBOX_TOKEN</code> in your .env file.</p>
            <p>Get a free token at <a href="https://mapbox.com" target="_blank" rel="noopener noreferrer">mapbox.com</a></p>
          </div>
        )}

        {/* Search Panel */}
        <SearchPanel
          sightings={sightings}
          onSelectSighting={handleSelectSighting}
          isOpen={isSearchOpen}
          onToggle={() => setIsSearchOpen((prev) => !prev)}
        />

        {/* Context Menu */}
        {contextMenu.isOpen && (
          <div
            className={styles.contextMenu}
            style={{
              left: contextMenu.x,
              top: contextMenu.y,
            }}
          >
            <button onClick={handleContextMenuAdd} className={styles.contextMenuItem}>
              🐦 Add Bird Sighting
            </button>
          </div>
        )}

        {/* Help hint */}
        <div className={styles.hint}>
          Right-click on the map to add a sighting
        </div>
      </div>

      {/* Sighting Modal */}
      <SightingModal
        isOpen={isModalOpen}
        coordinates={pendingCoordinates}
        onSubmit={handleModalSubmit}
        onClose={handleModalClose}
      />
    </div>
  );
}

export default MapView;
