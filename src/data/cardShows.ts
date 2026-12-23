import type { CardRef } from './tcgdex';

export interface PickupPhoto {
  src: string;
  alt: string;
  caption?: string;
  subcaption?: string;
  scale?: number;
}

export function photoScale(scale?: number): number {
  if (scale == null || Number.isNaN(scale)) return 1;
  return Math.min(1, Math.max(0.1, scale));
}

export interface CardShowEvent {
  pickups: CardRef[];
  pickupPhotos?: PickupPhoto[];
  highlightsLabel?: string;
  highlights?: PickupPhoto[];
  intro?: string;
  outro?: string;
}
