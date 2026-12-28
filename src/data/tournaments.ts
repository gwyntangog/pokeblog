import { withBase } from '../lib/paths';

export type GameResult = string;

export function normalizeMatchResult(result: string): string {
  return result.toUpperCase().replace(/[^WLT-]/g, '');
}

export function matchGames(result: string): string {
  return normalizeMatchResult(result).replace(/-/g, '');
}

export function matchResultLabel(result: string): string {
  const normalized = normalizeMatchResult(result);
  if (!normalized) return result.trim();
  if (/^-+$/.test(normalized)) return '-';
  return normalized;
}

export function matchOutcome(result: string): 'W' | 'L' | 'T' {
  const games = matchGames(result);
  if (!games) return 'T';
  if (games.length === 1) {
    return games as 'W' | 'L' | 'T';
  }

  let wins = 0;
  let losses = 0;
  for (const game of games) {
    if (game === 'W') wins += 1;
    if (game === 'L') losses += 1;
  }

  if (wins > losses) return 'W';
  if (losses > wins) return 'L';
  return 'T';
}

export function matchOutcomeClass(result: string): string {
  return matchGames(result) ? matchOutcome(result).toLowerCase() : 'none';
}

export interface TournamentCalloutPokemon {
  name: string;
  sprite?: string;
}

export interface TournamentCallout {
  label: string;
  pokemon: TournamentCalloutPokemon[];
}

export interface TournamentRound {
  round: number;
  deck: string;
  opponent?: string;
  sprites: string[];
  result: GameResult;
  notes?: string;
  callouts?: TournamentCallout[];
}

export interface TournamentEvent {
  event: string;
  format: string;
  record: string;
  standing: string;
  deck: string;
  sprites: string[];
  intro?: string;
  outro?: string;
  rounds: TournamentRound[];
}

export function spriteSrc(name: string): string {
  return withBase(`/sprites/${name}.png`);
}

export function emojiSrc(name: string): string {
  return withBase(`/emoji/${name}.png`);
}

export function opponentLabel(opponent?: string): string {
  const name = opponent?.trim();
  return name ? name : '---';
}

const pixelEmojiFiles = [
  'angry-face-with-horns',
  'beaming-face-with-smiling-eyes',
  'cold-face',
  'face-blowing-a-kiss',
  'face-savoring-food',
  'face-vomiting',
  'face-with-hand-over-mouth',
  'face-with-open-eyes-and-hand-over-mouth',
  'face-with-peeking-eye',
  'face-with-raised-eyebrow',
  'face-with-tears-of-joy',
  'face-with-tongue',
  'grinning-face-with-smiling-eyes',
  'grinning-face-with-sweat',
  'grinning-squinting-face',
  'hot-face',
  'kissing-face-with-closed-eyes',
  'kissing-face',
  'loudly-crying-face',
  'melting-face',
  'money-mouth-face',
  'nauseated-face',
  'neutral-face',
  'rolling-on-the-floor-laughing',
  'saluting-face',
  'shushing-face',
  'skull-and-crossbones',
  'skull',
  'sleeping-face',
  'slightly-smiling-face',
  'smiling-face-with-halo',
  'smiling-face-with-heart-eyes',
  'smiling-face-with-hearts',
  'smiling-face-with-horns',
  'smiling-face-with-open-hands',
  'smiling-face-with-smiling-eyes',
  'smiling-face-with-sunglasses',
  'smiling-face-with-tear',
  'sneezing-face',
  'squinting-face-with-tongue',
  'star-struck',
  'thinking-face',
  'upside-down-face',
  'winking-face-with-tongue',
  'winking-face',
  'zany-face',
  'zipper-mouth-face',
] as const;

const pixelEmojiByCode: Record<string, string> = {
  melt: 'melting-face',
  lol: 'face-with-tears-of-joy',
  sob: 'loudly-crying-face',
  smile: 'slightly-smiling-face',
  thinking: 'thinking-face',
  ...Object.fromEntries(pixelEmojiFiles.map((name) => [name, name])),
};

const pixelEmojiByChar: Record<string, string> = {
  '👿': 'angry-face-with-horns',
  '😁': 'beaming-face-with-smiling-eyes',
  '🥶': 'cold-face',
  '😘': 'face-blowing-a-kiss',
  '😋': 'face-savoring-food',
  '🤮': 'face-vomiting',
  '🤭': 'face-with-hand-over-mouth',
  '🫢': 'face-with-open-eyes-and-hand-over-mouth',
  '🫣': 'face-with-peeking-eye',
  '🤨': 'face-with-raised-eyebrow',
  '😂': 'face-with-tears-of-joy',
  '😛': 'face-with-tongue',
  '😄': 'grinning-face-with-smiling-eyes',
  '😅': 'grinning-face-with-sweat',
  '😆': 'grinning-squinting-face',
  '🥵': 'hot-face',
  '😚': 'kissing-face-with-closed-eyes',
  '😗': 'kissing-face',
  '😭': 'loudly-crying-face',
  '🫠': 'melting-face',
  '🤑': 'money-mouth-face',
  '🤢': 'nauseated-face',
  '😐': 'neutral-face',
  '🤣': 'rolling-on-the-floor-laughing',
  '🫡': 'saluting-face',
  '🤫': 'shushing-face',
  '☠️': 'skull-and-crossbones',
  '☠': 'skull-and-crossbones',
  '💀': 'skull',
  '😴': 'sleeping-face',
  '🙂': 'slightly-smiling-face',
  '😇': 'smiling-face-with-halo',
  '😍': 'smiling-face-with-heart-eyes',
  '🥰': 'smiling-face-with-hearts',
  '😈': 'smiling-face-with-horns',
  '🤗': 'smiling-face-with-open-hands',
  '😊': 'smiling-face-with-smiling-eyes',
  '😎': 'smiling-face-with-sunglasses',
  '🥲': 'smiling-face-with-tear',
  '🤧': 'sneezing-face',
  '😝': 'squinting-face-with-tongue',
  '🤩': 'star-struck',
  '🤔': 'thinking-face',
  '🙃': 'upside-down-face',
  '😜': 'winking-face-with-tongue',
  '😉': 'winking-face',
  '🤪': 'zany-face',
  '🤐': 'zipper-mouth-face',
};

const pixelEmojiPattern = new RegExp(
  `:(?:${Object.keys(pixelEmojiByCode).sort((a, b) => b.length - a.length).join('|')}):|${Object.keys(pixelEmojiByChar).sort((a, b) => b.length - a.length).map((char) => char.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')}`,
  'g',
);

export function normalizeWriteup(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimStart())
    .join('\n')
    .trim();
}

export function splitPixelEmoji(text: string): Array<{ type: 'text' | 'emoji'; value: string }> {
  const parts: Array<{ type: 'text' | 'emoji'; value: string }> = [];
  let lastIndex = 0;

  for (const match of text.matchAll(pixelEmojiPattern)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      parts.push({ type: 'text', value: text.slice(lastIndex, index) });
    }

    const token = match[0];
    const file = token.startsWith(':')
      ? pixelEmojiByCode[token.slice(1, -1)]
      : pixelEmojiByChar[token];

    if (file) {
      parts.push({ type: 'emoji', value: file });
    } else {
      parts.push({ type: 'text', value: token });
    }

    lastIndex = index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return parts;
}
