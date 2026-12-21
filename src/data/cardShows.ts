import type { CardRef } from './tcgdex';

export interface PickupPhoto {
  src: string;
  alt: string;
  caption?: string;
  subcaption?: string;
}

export interface CardShowEvent {
  slug: string;
  pickups: CardRef[];
  pickupPhotos?: PickupPhoto[];
  highlightsLabel?: string;
  highlights?: PickupPhoto[];
  intro?: string;
  outro?: string;
}

// Card IDs come from TCGdex, the same API as the EV calculator.
// Look up a card with: https://api.tcgdex.net/v2/en/cards?name=pikachu
// Then paste the `id` field here, for example `sv08-238`.
// Change `highlightsLabel` to rename Highlights.
// `intro` and `outro` are optional write-ups. Add `subcaption` under a photo caption when you want a second line.
export const cardShows: CardShowEvent[] = [
  {
    slug: 'december-causeway-card-show',
    intro: `Causeway Card Show is ran by CardVault by Tom Brady, so it's heavily sports-focused. However, I did find some Pokemon tables, and two of them had particularly good selections! I was able to pick up a bunch of IR's I'd been eyeing.`,
    outro: `I enjoy scenes where the Pokemon are just chilling and living their lives (see Cyclizar, Sandile, and Mudsdale). I love HYOGONOSUKE's artwork, so I HAD to pick up the SCR Ledian. Also a big fan of the art style on the Sandile card and the Aarune card.

Overall, got a great trade in and a bunch of good deals. While most tables were for sports cards, the few Pokemon tables were pretty good. Since the Pokemon tables were so few, I think having a map or signs that mark where non-sports cards are would make it even better for other collectors. Otherwise, still a good experience, and I would go again!`,
    pickups: [
      { id: 'sv10.5b-135' },
      { id: 'sv04-195' },
      { id: 'sv04-215' },
      { id: 'sv05-175' },
      { id: 'svp-065' },
      { id: 'me06-124' },
      { id: 'me06-139' },
      { id: 'sv07-144' },
    ],
    pickupPhotos: [
      {
        src: '/assets/card-shows/december-causeway/pickups.jpg?v=2',
        alt: 'Cards picked up at the Causeway card show, laid out on a green table',
        caption: 'The Haul!!!',
      },
    ],
    highlightsLabel: 'Highlights',
    highlights: [
      {
        src: '/assets/card-shows/december-causeway/scream-tail.png',
        alt: 'Close-up of the Scream Tail card art',
        caption: 'Scream Tail',
        subcaption: 'me internally all the time'
      },
      {
        src: '/assets/card-shows/december-causeway/mudsdale.png',
        alt: 'Close-up of the Mudsdale card art',
        caption: 'Mudsdale',
        subcaption: "just a li'l guy"
      },
    ],
  },
];

export function cardShowBySlug(slug: string): CardShowEvent | undefined {
  return cardShows.find((event) => event.slug === slug);
}
