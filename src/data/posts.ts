import type { BlogPost, PostType } from './postTypes';

export type {
  BlogPost,
  CardShowBlogPost,
  LeagueBlogPost,
  OtherBlogPost,
  PostType,
  TournamentBlogPost,
} from './postTypes';

// Add a post by creating a new file in the matching folder:
//   src/content/tournaments/
//   src/content/card-shows/
//   src/content/leagues/
//   src/content/others/
// Copy an existing post of the same type, then change the slug, title, date, and write-up.
// League pickups are optional. Leave `pickups` out and that section will not appear.
const postModules = import.meta.glob<{ default: BlogPost }>(
  [
    '../content/tournaments/*.ts',
    '../content/card-shows/*.ts',
    '../content/leagues/*.ts',
    '../content/others/*.ts',
  ],
  { eager: true },
);

function expectedType(path: string): PostType[] {
  const normalized = path.replaceAll('\\', '/');
  if (normalized.includes('/content/tournaments/')) return ['tournament'];
  if (normalized.includes('/content/card-shows/')) return ['card-show'];
  if (normalized.includes('/content/leagues/')) return ['league'];
  return ['other'];
}

export const posts: BlogPost[] = Object.entries(postModules).map(([path, mod]) => {
  if (!mod.default) {
    throw new Error(`Post file ${path} is missing a default export`);
  }

  const allowed = expectedType(path);
  if (!allowed.includes(mod.default.type)) {
    throw new Error(`Post file ${path} has type "${mod.default.type}", expected ${allowed.join(' or ')}`);
  }

  return mod.default;
});

export const typeLabels: Record<PostType, string> = {
  'card-show': 'Card show',
  tournament: 'Tournament',
  league: 'League',
  other: 'Other',
};

export function postLabel(post: BlogPost): string {
  if (post.type === 'other' && post.label?.trim()) {
    return post.label.trim();
  }
  return typeLabels[post.type];
}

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

export function hasLeaguePickups(pickups?: {
  intro?: string;
  outro?: string;
  photos?: unknown[];
  cards?: unknown[];
  highlights?: unknown[];
}): boolean {
  if (!pickups) return false;
  return Boolean(
    pickups.intro?.trim()
    || pickups.outro?.trim()
    || (pickups.photos?.length ?? 0) > 0
    || (pickups.cards?.length ?? 0) > 0
    || (pickups.highlights?.length ?? 0) > 0,
  );
}
