/**
 * Sighting Modal for FeatherFind
 * Modal form for adding/editing bird sightings
 */

import React, { useState, useEffect, useRef } from 'react';
import type { Coordinates, SightingFormData } from '../types/sighting';
import styles from './SightingModal.module.css';

interface SightingModalProps {
  isOpen: boolean;
  coordinates: Coordinates | null;
  initialData?: SightingFormData;
  onSubmit: (data: SightingFormData) => void;
  onClose: () => void;
}

export function SightingModal({
  isOpen,
  coordinates,
  initialData,
  onSubmit,
  onClose,
}: SightingModalProps) {
  const [formData, setFormData] = useState<SightingFormData>({
    birdName: '',
    location: '',
    date: new Date().toISOString().split('T')[0],
  });
  const birdNameRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData(initialData);
      } else {
        setFormData({
          birdName: '',
          location: '',
          date: new Date().toISOString().split('T')[0],
        });
      }
      // Focus the bird name input when modal opens
      setTimeout(() => birdNameRef.current?.focus(), 100);
    }
  }, [isOpen, initialData]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div 
        ref={modalRef}
        className={styles.modal}
        role="dialog"
        aria-labelledby="modal-title"
        aria-modal="true"
      >
        <button
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close modal"
        >
          ×
        </button>

        <h2 id="modal-title" className={styles.title}>
          🐦 Add Bird Sighting
        </h2>

        {coordinates && (
          <p className={styles.coords}>
            📍 {coordinates.lat.toFixed(4)}, {coordinates.lng.toFixed(4)}
          </p>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="birdName" className={styles.label}>
              Bird Name
            </label>
            <input
              ref={birdNameRef}
              id="birdName"
              name="birdName"
              type="text"
              value={formData.birdName}
              onChange={handleChange}
              placeholder="e.g., American Robin"
              className={styles.input}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="location" className={styles.label}>
              Location Description
            </label>
            <input
              id="location"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Central Park, near the lake"
              className={styles.input}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="date" className={styles.label}>
              Date
            </label>
            <input
              id="date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.actions}>
            <button type="button" className="btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save Sighting
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SightingModal;
