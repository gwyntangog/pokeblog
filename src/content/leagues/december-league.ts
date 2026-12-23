import type { LeagueBlogPost } from '../../data/postTypes';

const post: LeagueBlogPost = {
  slug: 'friars-unofficial-league-12-22-26',
  title: "[Unofficial] League @ Friar Tuck's",
  date: '2026-12-22',
  type: 'league',
  excerpt: 'Slowking games, a couple trades, and a late-night pack or two.',
  sprites: ['slowking'],
  coverAlt: 'Slowking pixel sprite',
  league: {
    matches: 2,
    trades: 'N/A',
    format: 'BO3',
    note: 'Unofficial league night.',
    intro: `No official league today since Marshall is out, but we were still welcome to use the space for matches. I really wanted to get in-person practice in so I came anyway. I got matches in with decks I haven't faced with slowking before (Festival Lead, Mega Greninja), so I thought it was a good experience.`,
    outro: ``,
    rounds: [
      {
        round: 1,
        deck: 'Festival Lead',
        sprites: ['dipplin'],
        result: 'WLW',
        opponent: "Nick F.",
        notes: `Flead, I think, is a good match for Slowking. I guess unless you brick, which is how I got two of my wins. The round with one loss was the most educational for me, I think. With Brave Bangle (+30), Kieran (+30), and Festival Grounds, Nick was able to swing for 320 and take my Kang out. Attack can even go up to 420 with Gladion's final battle.

        Not sure what the best thing to do is yet. Kyurem would be great if Rabsca and Shaymin aren't out yet. Kang becomes a liability due to the potential for high damage. Mew and Lillie's Clefairy seem like fair options, but both are two-prizers. My mew was taken out by Seaking with Brave Bangle, so it may just be the best strategy to minize multi-prizers on the board when playing against Flead. Would it be crazy to play like a complete 1-prizer deck?`,
      },
      {
        round: 2,
        deck: 'Mega Greninja',
        sprites: ['greninja-mega'],
        result: 'WW-',
        opponent: "Jared M.",
        notes: `Jared had Shaymin in his deck, which worried me a bit. Fortunately for me I had the SSP Annihilape, so I was able to take multiple prize cards from going for the active. For the first round, I did 1-3-2 prize cards. For the second round, it was getting dicey towards the end. All my slowpokes and slowkings were in the grave. So I did the crazy thing and did Mew with Kang's attack. To my luck I hit three heads and won the game.`,
      },
    ],
    pickups: {
      intro: `Unfortunately didn't find anything I wanted to pick up in the display case. I like Trainer Gallery cards and IRs, and sometimes V pokemon, but none really appealed to me. I could've just paied the $5 entry, but got the delusion I might be able to get something big from DLR for my master set and bought two packs. That was a lie. Not even an ex. The Mega Rayquaza SIR is just so frigging cool. But I should know that buying the card is probably cheaper than chasing the card through packs. And by "probably", I mean a LOT more likely.

      On the way back, I hit up a Newbury Comics branch and picked up two packs of Cookie Run Kingdom. I don't play the game (just haven't got to it), but I played the Cookie Run Kingdom mobile game for a while, so I really like seeing the characters on the cards. And the cards are all so cute! And the packs are cheaper too, compared to Pokemon and Magic.`,
      photos: [
        // {
        //   src: 'assets/posts/league-12-22-26_crk_pickup.png',
        //   alt: 'Cards picked up at league',
        //   caption: 'Pinecone Cookie',
        //   subcaption: 'what a cutiepie',
        //   scale: 0.2,
        // },
      ],
    },
  },
};

export default post;
