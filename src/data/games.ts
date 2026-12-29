// status: 'live'  - the game can be downloaded from Google Play (needs playUrl)
//         'soon'  - the game is still in production
export const studioUrl = {
  pl: 'https://snowmothgames.com/',
  en: 'https://snowmothgames.com/en/'
};

// The one place to change the Drumoria store link, both languages use it.
const drumoriaPlayUrl = 'https://play.google.com/store/apps/details?id=com.snowmothgames.drumoria';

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
      slug: 'tap-tap-seal',
      name: 'Tap Tap Seal',
      tagline: 'Jeden palec, jedna foka',
      url: 'https://snowmothgames.com/games/tap-tap-seal/',
      playUrl: 'https://play.google.com/store/apps/details?id=com.snowmothgames.taptapseal&hl=pl',
      status: 'live',
      description: 'Zręcznościowa gra na jeden palec. Tapnij, żeby foka podpłynęła w górę, omijaj kolumny i odkryj 20 podwodnych scenerii.',
      accent: '#5eead4'
    },
    {
      slug: 'feudal-life',
      name: 'Feudal Life',
      tagline: 'Jedno życie. Cały ród.',
      url: 'https://snowmothgames.com/games/feudal-life/',
      playUrl: 'https://play.google.com/store/apps/details?id=com.snowmothgames.feudallife&hl=pl',
      status: 'live',
      description: 'Tekstowy symulator życia w średniowiecznej Europie. Przeżyj życie od narodzin do starości i poprowadź swój ród przez pokolenia.',
      accent: '#d4a94e'
    },
    {
      slug: 'drumoria',
      name: 'Drumoria',
      tagline: 'Wojownicy Pomarańczowego Słońca',
      url: 'https://snowmothgames.com/games/drumoria/',
      playUrl: `${drumoriaPlayUrl}&hl=pl`,
      status: 'live',
      description: 'Gra rytmiczna na czterech bębnach: DUM, BA, RA i KA. Wybijaj komendy, a plemię jednookich wojowników odpowie śpiewem i ruszy do walki przez 10 światów.',
      accent: '#ff9f43'
    },
    {
      slug: 'plask',
      name: 'Plask!',
      tagline: 'Foka przez ulicę',
      url: 'https://snowmothgames.com/games/plask/',
      playUrl: 'https://play.google.com/store/apps/details?id=com.snowmothgames.plask&hl=pl',
      status: 'live',
      description: 'Zręcznościowa gra na jeden palec. Stuknij, a foka skoczy z głośnym plaskiem. Przeprowadź ją przez ulice, tory i lawę, odwiedź 9 krain i odkryj 100 fok.',
      accent: '#ff8a7a'
    },
    {
      slug: 'fruu',
      name: 'Fruu! Lot foki',
      tagline: 'Mors skacze, foka leci',
      url: 'https://snowmothgames.com/games/fruu/',
      playUrl: 'https://play.google.com/store/apps/details?id=com.snowmothgames.fruu&hl=pl',
      status: 'live',
      description: 'Zręcznościowa gra o foce, która chce polatać. Mors skacze na deskę, a foka startuje jak z katapulty. Odbijaj ją od mew, chmur i balonów, zbieraj rybki i odwiedź 9 krain.',
      accent: '#ffc857'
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
      slug: 'tap-tap-seal',
      name: 'Tap Tap Seal',
      tagline: 'One finger, one seal',
      url: 'https://snowmothgames.com/en/games/tap-tap-seal/',
      playUrl: 'https://play.google.com/store/apps/details?id=com.snowmothgames.taptapseal&hl=en',
      status: 'live',
      description: 'A one-finger arcade game. Tap to make the seal swim up, dodge the columns and discover 20 underwater settings.',
      accent: '#5eead4'
    },
    {
      slug: 'feudal-life',
      name: 'Feudal Life',
      tagline: 'One life. A whole dynasty.',
      url: 'https://snowmothgames.com/en/games/feudal-life/',
      playUrl: 'https://play.google.com/store/apps/details?id=com.snowmothgames.feudallife&hl=en',
      status: 'live',
      description: 'A text-based life simulator set in medieval Europe. Live a life from birth to old age and lead your house through the generations.',
      accent: '#d4a94e'
    },
    {
      slug: 'drumoria',
      name: 'Drumoria',
      tagline: 'Warriors of the Orange Sun',
      url: 'https://snowmothgames.com/en/games/drumoria/',
      playUrl: `${drumoriaPlayUrl}&hl=en`,
      status: 'live',
      description: 'A rhythm game played on four drums: DUM, BA, RA and KA. Beat out commands and a tribe of one-eyed warriors sings back and fights its way through 10 worlds.',
      accent: '#ff9f43'
    },
    {
      slug: 'plask',
      name: 'Plask!',
      tagline: 'A seal crosses the road',
      url: 'https://snowmothgames.com/en/games/plask/',
      playUrl: 'https://play.google.com/store/apps/details?id=com.snowmothgames.plask&hl=en',
      status: 'live',
      description: 'A one-finger arcade game. Tap and the seal hops with a loud splat. Get it across roads, railway tracks and lava, visit 9 worlds and discover 100 seals.',
      accent: '#ff8a7a'
    },
    {
      slug: 'fruu',
      name: 'Fruu! Flying Seal',
      tagline: 'The walrus jumps, the seal flies',
      url: 'https://snowmothgames.com/en/games/fruu/',
      playUrl: 'https://play.google.com/store/apps/details?id=com.snowmothgames.fruu&hl=en',
      status: 'live',
      description: 'An arcade game about a seal that wants to fly. A walrus jumps on a plank and the seal takes off like from a catapult. Bounce off seagulls, clouds and balloons, collect fish and visit 9 lands.',
      accent: '#ffc857'
    }
  ]
};
