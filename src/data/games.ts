// status: 'live'  - the game can be downloaded from Google Play (needs playUrl)
//         'soon'  - the game is still in production
export const studioUrl = {
  pl: 'https://snowmothgames.com/',
  en: 'https://snowmothgames.com/en/'
};

export const games = {
  pl: [
    {
      slug: 'foki',
      name: 'Foki',
      tagline: 'Mała wielka przygoda!',
      url: 'https://snowmothgames.com/games/foki/',
      playUrl: 'https://play.google.com/store/apps/details?id=com.snowmothgames.foki&hl=pl',
      status: 'live',
      description: 'Kolorowa gra logiczna match-3. Łącz rybki, muszelki i rozgwiazdy, pomagaj fokom i odkrywaj mapę lodowych wysp.',
      accent: '#38bdf8'
    },
    {
      slug: 'feudal-life',
      name: 'Feudal Life',
      tagline: 'Jedno życie. Cały ród.',
      url: 'https://snowmothgames.com/games/feudal-life/',
      playUrl: null,
      status: 'soon',
      description: 'Tekstowy symulator życia w średniowiecznej Europie. Przeżyj życie od narodzin do starości i poprowadź swój ród przez pokolenia.',
      accent: '#d4a94e'
    }
  ],
  en: [
    {
      slug: 'foki',
      name: 'Foki',
      tagline: 'A little big adventure!',
      url: 'https://snowmothgames.com/en/games/foki/',
      playUrl: 'https://play.google.com/store/apps/details?id=com.snowmothgames.foki&hl=en',
      status: 'live',
      description: 'A colourful match-3 puzzle game. Match fish, shells and starfish, help the seals and explore a map of icy islands.',
      accent: '#38bdf8'
    },
    {
      slug: 'feudal-life',
      name: 'Feudal Life',
      tagline: 'One life. A whole dynasty.',
      url: 'https://snowmothgames.com/en/games/feudal-life/',
      playUrl: null,
      status: 'soon',
      description: 'A text-based life simulator set in medieval Europe. Live a life from birth to old age and lead your house through the generations.',
      accent: '#d4a94e'
    }
  ]
};
