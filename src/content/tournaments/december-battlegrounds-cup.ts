import type { TournamentBlogPost } from '../../data/postTypes';

const post: TournamentBlogPost = {
  slug: 'december-battlegrounds-cup',
  title: 'Challenge @ Battlegrounds',
  date: '2026-12-27',
  type: 'tournament',
  excerpt: '2-2-0 record, finishing 11th of 16.',
  cover: '/assets/posts/battlegrounds_decks.jpg',
  coverAlt: 'Battlegrounds decks',
  tournament: {
    event: 'Challenge @ Battlegrounds',
    format: 'BO1',
    record: '2-2-0',
    standing: '11/16',
    deck: 'Slowking',
    sprites: ['slowking'],
    intro: `Bro said it was gonna be chill but it was not chill... :skull: the games were great though so I guess I can't really complain :thinking-face:.`,
    outro: `I'm considering some deck changes, or maybe trying the damage modifier version of Slowking. I like having Special Red Card and Judge in, but I may have to rethink which cards I replaced from my original list.`,
    rounds: [
      {
        round: 1,
        deck: 'Basic Box',
        opponent: 'Chris P.',
        sprites: ['kangaskhan-mega', 'ogerpon-wellspringtera','latias'],
        result: 'W',
        notes: `This was crazy. :< I never understood how people got ties before today. I tried to do the strategy I discussed with Jordan at the previous cup, and try to get all 6 prize cards in one turn. The turn after my first Kyurem, I needed another Psychic energy to get an attack out. Unfortunately did not have it. We went into overtime due to sobbing. Opponent discarded Koraidon early on. This makes me think the one pokemon at a time strategy may work if Koraidon is not in play. Also unfortunate that my switch and Fez were prized, but such is life. It was a good game.`,
        callouts: [{ label: 'Sob', pokemon: [{ name: 'Wellspring Mask Ogerpon', sprite: 'ogerpon-wellspringtera' }] }],
      },
      {
        round: 2,
        deck: 'Festival Lead',
        opponent: 'Nick F.',
        sprites: ['applin', 'thwackey'],
        result: 'L',
        notes: `Bricked. :< No other words. Bro didn't even need to bench Shaymin nor Rabsca. That's how cooked I was. :skull:

        I did get to play another round with Nick after, and it went well. My opening was better, so he did end up benching Shaymin and Rabsca. I'm not really sure what the best approach is when they are on the bench though. Munkidori? Not sure. Or should I just play like a pure 1-prizer deck? Kang is a big liability.`
      },
      {
        round: 3,
        deck: 'Greninja',
        opponent: 'Brandon A.',
        sprites: ['greninja-mega','greninja','zoroark'],
        result: 'L',
        notes: `Weird setup. I wonder why Zoroark for the draw engine instead of drakloak? Maybe the higher HP? I got a Kyurem out early in the game and took out 3 Froakies. Unfortunately got red carded and hit a terrible new hand, so my opponent was able to recover and win. I need to take more notice of the prize card count, and try not to jump to 3 or less too fast.`,
      },
      {
        round: 4,
        deck: `Erika's Vileplume`,
        opponent: 'Sam H.',
        sprites: ['azurill','tangela','vileplume'],
        result: 'W',
        notes: `A  pretty cool deck idea, but unfortunately didn't get to set up. Kyurem'd the Azurill and Erika's Oddish for game early on.`,
        callouts: [{
          label: 'what a cutiepie.',
          pokemon: [
            { name: 'Azurill', sprite: 'azurill' },
          ],
        }],
      },
    ],
  },
};

export default post;
