import type { PickupPhoto } from './cardShows';
import type { CardRef } from './tcgdex';
import type { TournamentRound } from './tournaments';

export interface LeaguePickups {
  intro?: string;
  outro?: string;
  photos?: PickupPhoto[];
  cards?: CardRef[];
  highlights?: PickupPhoto[];
  highlightsLabel?: string;
}

export type LeagueCount = number | 'N/A';

export interface LeagueEvent {
  matches: LeagueCount;
  trades: LeagueCount;
  format: string;
  note?: string;
  intro?: string;
  outro?: string;
  rounds: TournamentRound[];
  pickups?: LeaguePickups;
}

export function leagueCountLabel(value: LeagueCount): string {
  return value === 'N/A' ? 'N/A' : String(value);
}
