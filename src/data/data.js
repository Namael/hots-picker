export const MAPS = [
  {
    id: 'alterac-pass',
    name: 'Alterac Pass',
    objective: 'Jízda jezdců',
    description: 'Dlouhá mapa se dvěma jízdami jezdců. Poke a sustain compy jsou silné. Frontline hrdinové dominují v boji o koridory.',
    image: 'https://static.icy-veins.com/images/heroes/map-portrait-alterac-pass.jpg',
  },
  {
    id: 'battlefield-of-eternity',
    name: 'Battlefield of Eternity',
    objective: 'Immortálové',
    description: 'Mapa se dvěma Immortály. Výbuchové a burst damage compy jsou velmi silné. Rychlé zabití Immortála je klíčové.',
    image: 'https://static.icy-veins.com/images/heroes/map-portrait-battlefield-of-eternity.jpg',
  },
  {
    id: 'blackhearts-bay',
    name: "Blackheart's Bay",
    objective: 'Mince',
    description: 'Mapa se sbíráním mincí. Assassini a mobilní hrdinové jsou silní. Split-push strategie jsou efektivní.',
    image: 'https://static.icy-veins.com/images/heroes/map-portrait-blackhearts-bay.jpg',
  },
  {
    id: 'braxis-holdout',
    name: 'Braxis Holdout',
    objective: 'Zerg vlny',
    description: 'Mapa se Zerg vlnami. Silné AOE a wave clear compy jsou klíčové. Soaking je velmi důležitý.',
    image: 'https://static.icy-veins.com/images/heroes/map-portrait-braxis-holdout.jpg',
  },
  {
    id: 'cursed-hollow',
    name: 'Cursed Hollow',
    objective: 'Tributes',
    description: 'Klasická mapa se sbíráním Tributů. All-around compy jsou silné. Teamfight v centru mapy je klíčový.',
    image: 'https://static.icy-veins.com/images/heroes/map-portrait-cursed-hollow.jpg',
  },
  {
    id: 'dragon-shire',
    name: 'Dragon Shire',
    objective: 'Dragon Knight',
    description: 'Mapa s Dragon Knightem. Tankové a sustain compy jsou silné. Kontrola dvou věží a sanctuáře je klíčová.',
    image: 'https://static.icy-veins.com/images/heroes/map-portrait-dragon-shire.jpg',
  },
  {
    id: 'garden-of-terror',
    name: 'Garden of Terror',
    objective: 'Terrorové semínka',
    description: 'Mapa se sbíráním semínek v noci. Split-push hrdinové jsou silní. Noční fáze vyžaduje efektivní farming.',
    image: 'https://static.icy-veins.com/images/heroes/map-portrait-garden-of-terror.jpg',
  },
  {
    id: 'hanamura-temple',
    name: 'Hanamura Temple',
    objective: 'Payload (vozík)',
    description: 'Mapa s eskortou vozíků. Poke a zónování jsou klíčové. Silné sustain compy dominují.',
    image: 'https://static.icy-veins.com/images/heroes/map-portrait-hanamura-temple.jpg',
  },
  {
    id: 'infernal-shrines',
    name: 'Infernal Shrines',
    objective: 'Punisher',
    description: 'Mapa s Punishery. Burst damage a silné teamfight compy jsou klíčové. Úzké koridory zvýhodňují AOE hrdinové.',
    image: 'https://static.icy-veins.com/images/heroes/map-portrait-infernal-shrines.jpg',
  },
  {
    id: 'sky-temple',
    name: 'Sky Temple',
    objective: 'Chrámy',
    description: 'Mapa se třemi chrámy. Splitpush a macrofocus jsou silné. Hrdinové s globálním pohybem mají výhodu.',
    image: 'https://static.icy-veins.com/images/heroes/map-portrait-sky-temple.jpg',
  },
  {
    id: 'tomb-of-the-spider-queen',
    name: 'Tomb of the Spider Queen',
    objective: 'Pavoučí kameny',
    description: 'Mapa se sbíráním pavoučích kamenů. Silné lane clear a sustain jsou klíčové. Assassini jsou velmi efektivní.',
    image: 'https://static.icy-veins.com/images/heroes/map-portrait-tomb-of-the-spider-queen.jpg',
  },
  {
    id: 'towers-of-doom',
    name: 'Towers of Doom',
    objective: 'Zvony věží',
    description: 'Mapa bez přímého útoku na core. Poke, zónování a macro play jsou klíčové. Hrdinové s globálním dosahem vynikají.',
    image: 'https://static.icy-veins.com/images/heroes/map-portrait-towers-of-doom.jpg',
  },
  {
    id: 'volskaya-foundry',
    name: 'Volskaya Foundry',
    objective: 'Triglav Protector',
    description: 'Mapa s mechom Triglav Protector. Silné teamfight compy jsou klíčové. Kontrola středu mapy dává velkou výhodu.',
    image: 'https://static.icy-veins.com/images/heroes/map-portrait-volskaya-foundry.jpg',
  },
  {
    id: 'warhead-junction',
    name: 'Warhead Junction',
    objective: 'Nukleární hlavice',
    description: 'Mapa s nukleárními hlavicemi. Mobilní a sustain hrdinové jsou silní. Sbírání hlavic vyžaduje mapawareness.',
    image: 'https://static.icy-veins.com/images/heroes/map-portrait-warhead-junction.jpg',
  },
];

export const ROLES = ['Tank', 'Bruiser', 'Healer', 'Melee Assassin', 'Ranged Assassin', 'Support'];

export const ROLE_ICONS = {
  'Tank': '🛡️',
  'Bruiser': '⚔️',
  'Healer': '💚',
  'Melee Assassin': '🗡️',
  'Ranged Assassin': '🏹',
  'Support': '🔮',
};

export function getHeroPortraitUrl(heroName) {
  // Convert hero name to slug for Icy Veins portrait URL
  const specialSlugs = {
    "E.T.C.": 'e-t-c',
    "Mal'Ganis": 'malganis',
    "Gul'dan": 'guldan',
    "Kael'thas": 'kaelthas',
    "Kel'Thuzad": 'kel-thuzad',
    'D.Va': 'dva',
    'Li-Ming': 'li-ming',
    'Li Li': 'li-li',
    'Lt. Morales': 'lt-morales',
    'Lúcio': 'lucio',
    'Sgt. Hammer': 'sgt-hammer',
    'The Butcher': 'the-butcher',
    'The Lost Vikings': 'the-lost-vikings',
    "Zul'jin": 'zuljin',
    "Anub'arak": 'anubarak',
  };

  const slug = specialSlugs[heroName] || heroName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  return `https://static.icy-veins.com/images/heroes/portraits/${slug}.jpg`;
}
