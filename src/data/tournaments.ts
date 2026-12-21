import { withBase } from '../lib/paths';

export type GameResult = 'W' | 'L' | 'T';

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
  slug: string;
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

export const tournaments: TournamentEvent[] = [
  {
    slug: 'december-zenith-cup',
    event: 'Cup @ Zenith Comics',
    format: 'BO1',
    record: '4-2-0',
    standing: '12/37',
    deck: 'Slowking',
    sprites: ['slowking'],
    intro: `Zenith Comics is a bit of a trek so I had to head out early. Got there around 11:30 for deck check and got a warm-up match in with Matt H. (basic box). Forgot to bench Latias but had the pokedacity to retreat Mega Kang... It's a sign to do more in-person practice.`,
    outro: `Ended with a 4-2-0. Not bad, but I want to make it to top cut one day. Gonna try to get more in-person matches in before the Panda cup on January 3rd.`,
    rounds: [
      {
        round: 1,
        deck: 'Basic Box',
        opponent: 'Jordan R.',
        sprites: ['kangaskhan-mega', 'koraidon', 'ogerpon-wellspringtera','ogerpon-tealtera','latias'],
        result: 'L',
        notes: `Jordan actually first got me into playing Slowking, so he knows (almost) everything I have in my deck. The last time I played him, I won. But I think that made me complacent. The new addition to the deck that took me down was Koraidon, which made it a lot easier for him to take out my Mega Kang. My approach for basic box (and basic box style) decks was to take down the current active Pokemon. After the match, Jordan helped me consider using Kyurem twice instead, to take all 6 prize cards. I was starting out conservative with Kyurem usage since it burns energy up and requires a better bench set up (unless I get a boomerang energy out). Noted for next time. Also, this made me realize I should play more in-person matches. I forgot to put Latias on my bench (again!). Good thing I had the switch.`,
        callouts: [{ label: 'Killer of my Kang rip.', pokemon: [{ name: 'Koraidon', sprite: 'koraidon' }] }],
      },
      {
        round: 2,
        deck: 'Mega Excadrill',
        opponent: 'Brian C.',
        sprites: ['excadrill-mega', 'genesect','metang','metagross'],
        result: 'W',
        notes: `I was evil and Kyurem'ed away all his Metangs early in the game so he got stuck without energy. This was a great strategy for Mega Excadrill. Finished the game using SSP Annihilape, which I think was a great addition to my deck.`,
        // callouts: [{ label: 'My change', pokemon: [{ name: 'SSP Annihilape', sprite: 'annihilape' }] }],
      },
      {
        round: 3,
        deck: 'Hydrapple',
        opponent: 'JP C.',
        sprites: ['hydrapple','ogerpon-tealtera'],
        result: 'W',
        notes: `JP beat me the last time I played against him, and I felt so bad because the last time I was a Hydrapple I got cooked by Slowking. But he said he just got lucky that time. I took down tera pokemon with Metagross, then finished Hydrapple ex off with SSP Annihilape. After the match I got a nice trade for the Chandelure Trainer Gallery card yippee.`,
      },
      {
        round: 4,
        deck: 'Abra Kadabra',
        opponent: 'Sam H.',
        sprites: ['alakazam', 'budew','genesect','dunsparce'],
        result: 'L',
        notes: `Alakazam decks worry me the most. I realize now this is probaly a remnant from the time I played Dragapult and Hydrapple. (Since the higher prize card pokemon you have, the more cooked you are against Alakazam.) And probably since I usually see them with Shaymin. This deck did not have Shaymin, but it did have Budew, which is also evil. I think I worried too much that I did a Kyurem too early in the game and this left my board state messed up. I think it would have gone differently if I waited a turn before using Kyurem. There was a chance where I could have taken another three prize cards using Kyurem but I wasnt able to draw into everything that I needed. I also clearly remember a turn where I wanted to use my prime catcher, but ACE SPEC Nullifier Genesect was out. Since I run a lot of special energy, Ruffian and Enhanced Hammer really disrupted me. Was a close match and I think I'm improving but this is a good reminder to invest in a better board state.`,
        callouts: [{
          label: 'Cause of my pain.',
          pokemon: [
            { name: 'Budew', sprite: 'budew' },
            { name: 'Genesect', sprite: 'genesect' },
          ],
        }],
      },
      {
        round: 5,
        deck: 'Mega Rayquaza',
        opponent: 'John L.',
        sprites: ['talonflame','kangaskhan-mega','hooh','rayquaza-mega','latias'],
        result: 'W',
        notes: `Highkey only won due to a misplay. Because of my experience with basic box earlier in the tournament, I was trying to set up a 6 prize card turn. This did not work since Ho-oh's Shining Feathers heals all the opponent's pokemon. So I got 1 Kyurem out but switched back to my tactic of going for the active Pokemon. There was a turn where my opponent could have bossed up my Mega Kang and won, but he accidentally bossed up Lily's Clefairy instead, which bought me enough time to take my remaining prize cards.`,
        callouts: [{ label: "Stopped my 6 prize turn rip. I hate trainer's Pokemon. Ethan? Why Ethan? All the Pokemon should be mine.", pokemon: [{ name: "Ethan's Ho-oh", sprite: 'hooh' }] }],
      },
      {
        round: 6,
        deck: 'Mega Excadrill',
        opponent: 'Eddie P.',
        sprites: ['excadrill-mega','skarmory-mega','metang','shaymin'],
        result: 'W',
        notes: `The last time I played Eddie he was playing Mega Chonk (Mega Venusaur) and he won both times against me (this actually got me to switch from PBL Annihilape to SSP Annihilape). Today he was playing Mega Excadrill, which I think favors me but I do think that my luck isn't very good. He had a Shaymin on the bench though, which worried me since that meant I wouldn't be able to take out all the Metangs and Beldums at once. I took out Fez using Zeraora, then Mega Excadrill using SSP Annihilape. Needed a lot of specific cards to finish the game, so I had to promote Mega Kang to get them with Ciphermaniac. Luckily I had prime catcher, which also helped me pull a single-prizer to my opponent's active for game.`,
        callouts: [{ label: 'Highkey blocking my shots.', pokemon: [{ name: 'Shaymin', sprite: 'shaymin' }] }],
      },
    ],
  },
];

export function tournamentBySlug(slug: string): TournamentEvent | undefined {
  return tournaments.find((event) => event.slug === slug);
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
