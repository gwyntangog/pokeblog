export type PostType = 'card-show' | 'tournament' | 'match' | 'highlights';

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  type: PostType;
  excerpt: string;
  cover?: string;
  coverAlt?: string;
  sprites?: string[];
}

export const posts: BlogPost[] = [
  {
    slug: 'december-zenith-cup',
    title: 'Cup @ Zenith Comics',
    date: '2026-12-20',
    type: 'tournament',
    excerpt: '4-2-0 record, finishing 12th of 37.',
    sprites: ['slowking'],
    coverAlt: 'Slowking pixel sprite',
  },
  {
    slug: 'december-causeway-card-show',
    title: 'Causeway Card Show @ Big Night Live Boston',
    date: '2026-12-19',
    type: 'card-show',
    excerpt: 'Card show pick-ups! Got a nice trade in.',
    cover: '/assets/card-shows/december-causeway/pickups.jpg',
    coverAlt: 'Cards picked up at the Causeway card show, laid out on a green table',
  },
  // {
  //   slug: 'december-locals',
  //   title: 'December locals recap',
  //   date: '2026-12-07',
  //   type: 'tournament',
  //   excerpt: 'Placeholder tournament write-up. Add pairings, deck choice, and how the rounds went.',
  //   cover: '/assets/posts/dragapult_dusk.jpeg',
  //   coverAlt: 'Dragapult deck cards',
  // },
  // {
  //   slug: 'dragapult-feature-match',
  //   title: 'Feature match: Dragapult',
  //   date: '2026-11-29',
  //   type: 'match',
  //   excerpt: 'Placeholder match report. Drop in the game log, key turns, and what you would change next time.',
  //   cover: '/assets/posts/dragapult_dusk.jpeg',
  //   coverAlt: 'Dragapult cards from a match',
  // },
  // {
  //   slug: 'binder-highlights',
  //   title: 'Binder highlights',
  //   date: '2026-11-16',
  //   type: 'highlights',
  //   excerpt: 'Placeholder collection post for favorite cards, steel and ghost full arts, and binder pages.',
  //   cover: '/assets/posts/Lyn_michi.jpeg',
  //   coverAlt: 'Michi method binder pages',
  // },
  // {
  //   slug: 'november-card-show',
  //   title: 'November card show notes',
  //   date: '2026-11-02',
  //   type: 'card-show',
  //   excerpt: 'Placeholder notes from an earlier show. Use this slot for vendor finds and trade recaps.',
  //   cover: '/assets/posts/mega_venusaur.jpeg',
  //   coverAlt: 'Mega Venusaur cards',
  // },
];

export const typeLabels: Record<PostType, string> = {
  'card-show': 'Card show',
  tournament: 'Tournament',
  match: 'Match',
  highlights: 'Highlights',
};

export function sortedPosts(list: BlogPost[] = posts): BlogPost[] {
  return [...list].sort((a, b) => b.date.localeCompare(a.date));
}

export function latestOfType(type: PostType): BlogPost | undefined {
  return sortedPosts().find((post) => post.type === type);
}

export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}
