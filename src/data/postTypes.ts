import type { CardShowEvent, PickupPhoto } from './cardShows';
import type { LeagueEvent } from './leagues';
import type { TournamentEvent } from './tournaments';

export type PostType = 'card-show' | 'tournament' | 'league' | 'other';

interface BlogPostBase {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  cover?: string;
  coverAlt?: string;
  sprites?: string[];
}

export interface TournamentBlogPost extends BlogPostBase {
  type: 'tournament';
  tournament: TournamentEvent;
}

export interface CardShowBlogPost extends BlogPostBase {
  type: 'card-show';
  cardShow: CardShowEvent;
}

export interface LeagueBlogPost extends BlogPostBase {
  type: 'league';
  league: LeagueEvent;
}

export interface OtherBlogPost extends BlogPostBase {
  type: 'other';
  label?: string;
  body?: string;
  pickupPhotos?: PickupPhoto[];
  matchPhotos?: PickupPhoto[];
  pickupsLabel?: string;
  matchesLabel?: string;
}

export type BlogPost = TournamentBlogPost | CardShowBlogPost | LeagueBlogPost | OtherBlogPost;
