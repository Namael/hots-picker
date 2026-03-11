// Hero portrait URL helper
const SLUG_OVERRIDES = {
  'E.T.C.': 'etc',
  'Lt. Morales': 'lt-morales',
  'D.Va': 'dva',
  'Cho\'gall': 'chogall',
  'The Butcher': 'the-butcher',
  'The Lost Vikings': 'the-lost-vikings',
  'Sgt. Hammer': 'sgt-hammer',
  'Xul': 'xul',
  'Blaze': 'blaze',
  'Kel\'Thuzad': 'kelthuzad',
  'Mal\'Ganis': 'malganis',
  'Deathwing': 'deathwing',
  'Qhira': 'qhira',
}

export function heroSlug(name) {
  if (SLUG_OVERRIDES[name]) return SLUG_OVERRIDES[name]
  return name
    .toLowerCase()
    .replace(/['.]/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
}

export function getHeroPortraitUrl(name) {
  const slug = heroSlug(name)
  return `https://static.icy-veins.com/images/heroes/hero-portraits/${slug}.jpg`
}

export function getHeroGuideUrl(name) {
  const slug = heroSlug(name)
  return `https://www.icy-veins.com/heroes/${slug}-build-guide`
}

// Hero roles
export const ROLES = ['Tank', 'Bruiser', 'Support', 'Healer', 'Ranged Assassin', 'Melee Assassin', 'Specialist']

export const ALL_HEROES = [
  // Tanks
  { name: 'Anub\'arak', role: 'Tank' },
  { name: 'Arthas', role: 'Tank' },
  { name: 'Blaze', role: 'Tank' },
  { name: 'Diablo', role: 'Tank' },
  { name: 'E.T.C.', role: 'Tank' },
  { name: 'Garrosh', role: 'Tank' },
  { name: 'Johanna', role: 'Tank' },
  { name: 'Mal\'Ganis', role: 'Tank' },
  { name: 'Mei', role: 'Tank' },
  { name: 'Muradin', role: 'Tank' },
  { name: 'Stitches', role: 'Tank' },
  { name: 'Tyrael', role: 'Tank' },
  { name: 'Varian', role: 'Tank' },

  // Bruisers
  { name: 'Artanis', role: 'Bruiser' },
  { name: 'Cassia', role: 'Bruiser' },
  { name: 'Chen', role: 'Bruiser' },
  { name: 'Deathwing', role: 'Bruiser' },
  { name: 'D.Va', role: 'Bruiser' },
  { name: 'Hogger', role: 'Bruiser' },
  { name: 'Imperius', role: 'Bruiser' },
  { name: 'Leoric', role: 'Bruiser' },
  { name: 'Ragnaros', role: 'Bruiser' },
  { name: 'Rexxar', role: 'Bruiser' },
  { name: 'Sonya', role: 'Bruiser' },
  { name: 'Thrall', role: 'Bruiser' },
  { name: 'Xul', role: 'Bruiser' },
  { name: 'Yrel', role: 'Bruiser' },

  // Healers
  { name: 'Alexstrasza', role: 'Healer' },
  { name: 'Ana', role: 'Healer' },
  { name: 'Anduin', role: 'Healer' },
  { name: 'Auriel', role: 'Healer' },
  { name: 'Brightwing', role: 'Healer' },
  { name: 'Deckard', role: 'Healer' },
  { name: 'Kharazim', role: 'Healer' },
  { name: 'Li Li', role: 'Healer' },
  { name: 'Lt. Morales', role: 'Healer' },
  { name: 'Lúcio', role: 'Healer' },
  { name: 'Malfurion', role: 'Healer' },
  { name: 'Rehgar', role: 'Healer' },
  { name: 'Stukov', role: 'Healer' },
  { name: 'Tyrande', role: 'Healer' },
  { name: 'Uther', role: 'Healer' },
  { name: 'Whitemane', role: 'Healer' },

  // Support
  { name: 'Abathur', role: 'Support' },
  { name: 'Medivh', role: 'Support' },
  { name: 'The Lost Vikings', role: 'Support' },
  { name: 'Zarya', role: 'Support' },

  // Ranged Assassins
  { name: 'Azmodan', role: 'Ranged Assassin' },
  { name: 'Chromie', role: 'Ranged Assassin' },
  { name: 'Falstad', role: 'Ranged Assassin' },
  { name: 'Fenix', role: 'Ranged Assassin' },
  { name: 'Gall', role: 'Ranged Assassin' },
  { name: 'Gul\'dan', role: 'Ranged Assassin' },
  { name: 'Hanzo', role: 'Ranged Assassin' },
  { name: 'Icefury', role: 'Ranged Assassin' },
  { name: 'Jaina', role: 'Ranged Assassin' },
  { name: 'Junkrat', role: 'Ranged Assassin' },
  { name: 'Kael\'thas', role: 'Ranged Assassin' },
  { name: 'Kel\'Thuzad', role: 'Ranged Assassin' },
  { name: 'Li-Ming', role: 'Ranged Assassin' },
  { name: 'Lunara', role: 'Ranged Assassin' },
  { name: 'Mephisto', role: 'Ranged Assassin' },
  { name: 'Nazeebo', role: 'Ranged Assassin' },
  { name: 'Nova', role: 'Ranged Assassin' },
  { name: 'Orphea', role: 'Ranged Assassin' },
  { name: 'Probius', role: 'Ranged Assassin' },
  { name: 'Raynor', role: 'Ranged Assassin' },
  { name: 'Sgt. Hammer', role: 'Ranged Assassin' },
  { name: 'Sylvanas', role: 'Ranged Assassin' },
  { name: 'Tracer', role: 'Ranged Assassin' },
  { name: 'Tychus', role: 'Ranged Assassin' },
  { name: 'Valla', role: 'Ranged Assassin' },
  { name: 'Zagara', role: 'Ranged Assassin' },
  { name: 'Zul\'jin', role: 'Ranged Assassin' },

  // Melee Assassins
  { name: 'Alarak', role: 'Melee Assassin' },
  { name: 'Butcher', role: 'Melee Assassin' },
  { name: 'Genji', role: 'Melee Assassin' },
  { name: 'Illidan', role: 'Melee Assassin' },
  { name: 'Kerrigan', role: 'Melee Assassin' },
  { name: 'Maiev', role: 'Melee Assassin' },
  { name: 'Murky', role: 'Melee Assassin' },
  { name: 'Qhira', role: 'Melee Assassin' },
  { name: 'Samuro', role: 'Melee Assassin' },
  { name: 'The Butcher', role: 'Melee Assassin' },
  { name: 'Valeera', role: 'Melee Assassin' },
  { name: 'Zeratul', role: 'Melee Assassin' },

  // Specialists
  { name: 'Azmodan', role: 'Specialist' },
  { name: 'Cho', role: 'Specialist' },
  { name: 'Gazlowe', role: 'Specialist' },
  { name: 'Morales', role: 'Specialist' },
  { name: 'Murky', role: 'Specialist' },
  { name: 'Zagara', role: 'Specialist' },
].reduce((acc, hero) => {
  // Deduplicate by name
  if (!acc.find(h => h.name === hero.name)) {
    acc.push({
      ...hero,
      portrait: getHeroPortraitUrl(hero.name),
      guideUrl: getHeroGuideUrl(hero.name),
    })
  }
  return acc
}, []).sort((a, b) => a.name.localeCompare(b.name))

// Maps data
export const MAPS = [
  {
    id: 'battlefield-of-eternity',
    name: 'Battlefield of Eternity',
    image: 'https://static.icy-veins.com/images/heroes/maps/battlefield-of-eternity.jpg',
    description: 'Two immortals battle in the middle. Kill yours first to empower it and push.',
    strongHeroes: ['Illidan', 'Sonya', 'Kael\'thas', 'Jaina', 'Tyrael', 'Greymane', 'Zul\'jin', 'Tychus', 'Raynor'],
    guideUrl: 'https://www.icy-veins.com/heroes/battlefield-of-eternity-guide',
  },
  {
    id: 'blackhearts-bay',
    name: 'Blackheart\'s Bay',
    image: 'https://static.icy-veins.com/images/heroes/maps/blackhearts-bay.jpg',
    description: 'Collect coins from ghosts and chests, deliver to Blackheart for cannon fire.',
    strongHeroes: ['Falstad', 'Murky', 'Abathur', 'Zagara', 'Sylvanas', 'Azmodan', 'Gazlowe'],
    guideUrl: 'https://www.icy-veins.com/heroes/blackhearts-bay-guide',
  },
  {
    id: 'braxis-holdout',
    name: 'Braxis Holdout',
    image: 'https://static.icy-veins.com/images/heroes/maps/braxis-holdout.jpg',
    description: 'Capture beacons to fill a zerg wave. Defending the holdout is key.',
    strongHeroes: ['Zagara', 'Abathur', 'Dehaka', 'Stukov', 'Kerrigan', 'Zeratul', 'Artanis', 'Diablo'],
    guideUrl: 'https://www.icy-veins.com/heroes/braxis-holdout-guide',
  },
  {
    id: 'cursed-hollow',
    name: 'Cursed Hollow',
    image: 'https://static.icy-veins.com/images/heroes/maps/cursed-hollow.jpg',
    description: 'Collect 3 tributes to curse the enemy. Cursed minions drain structures.',
    strongHeroes: ['Johanna', 'E.T.C.', 'Malfurion', 'Tyrande', 'Valla', 'Raynor', 'Sylvanas', 'Li-Ming'],
    guideUrl: 'https://www.icy-veins.com/heroes/cursed-hollow-guide',
  },
  {
    id: 'dragons-shire',
    name: 'Dragon Shire',
    image: 'https://static.icy-veins.com/images/heroes/maps/dragons-shire.jpg',
    description: 'Control two shrines simultaneously to summon the Dragon Knight.',
    strongHeroes: ['Artanis', 'Dehaka', 'Muradin', 'E.T.C.', 'Falstad', 'Tyrael', 'Varian', 'Chen'],
    guideUrl: 'https://www.icy-veins.com/heroes/dragon-shire-guide',
  },
  {
    id: 'garden-of-terror',
    name: 'Garden of Terror',
    image: 'https://static.icy-veins.com/images/heroes/maps/garden-of-terror.jpg',
    description: 'Collect seeds at night to grow Garden Terror plant vehicles.',
    strongHeroes: ['Sylvanas', 'Zagara', 'Azmodan', 'Abathur', 'Nazeebo', 'Gazlowe', 'Murky'],
    guideUrl: 'https://www.icy-veins.com/heroes/garden-of-terror-guide',
  },
  {
    id: 'hanamura-temple',
    name: 'Hanamura Temple',
    image: 'https://static.icy-veins.com/images/heroes/maps/hanamura-temple.jpg',
    description: 'Escort payload to score points. Strong poke and sustained damage excel here.',
    strongHeroes: ['Azmodan', 'Raynor', 'Jaina', 'Li-Ming', 'Fenix', 'Ana', 'Lt. Morales', 'Stitches'],
    guideUrl: 'https://www.icy-veins.com/heroes/hanamura-temple-guide',
  },
  {
    id: 'haunted-mines',
    name: 'Haunted Mines',
    image: 'https://static.icy-veins.com/images/heroes/maps/haunted-mines.jpg',
    description: 'Collect skulls in underground mines to power your Golem. Sustain and tankiness matter.',
    strongHeroes: ['Muradin', 'Johanna', 'Sonya', 'Leoric', 'Xul', 'Raynor', 'Valla', 'Rexxar'],
    guideUrl: 'https://www.icy-veins.com/heroes/haunted-mines-guide',
  },
  {
    id: 'infernal-shrines',
    name: 'Infernal Shrines',
    image: 'https://static.icy-veins.com/images/heroes/maps/infernal-shrines.jpg',
    description: 'Defeat shrine guardians to summon Punisher bosses that push lanes.',
    strongHeroes: ['Jaina', 'Kael\'thas', 'Li-Ming', 'Zeratul', 'Illidan', 'Tyrande', 'Malfurion'],
    guideUrl: 'https://www.icy-veins.com/heroes/infernal-shrines-guide',
  },
  {
    id: 'sky-temple',
    name: 'Sky Temple',
    image: 'https://static.icy-veins.com/images/heroes/maps/sky-temple.jpg',
    description: 'Capture temples periodically to deal damage to enemy structures.',
    strongHeroes: ['Azmodan', 'Zagara', 'Sylvanas', 'Falstad', 'Raynor', 'Jaina', 'Tyrael', 'Johanna'],
    guideUrl: 'https://www.icy-veins.com/heroes/sky-temple-guide',
  },
  {
    id: 'tomb-of-the-spider-queen',
    name: 'Tomb of the Spider Queen',
    image: 'https://static.icy-veins.com/images/heroes/maps/tomb-of-the-spider-queen.jpg',
    description: 'Collect gems from minions, turn them in to summon Webweavers. Split-push meta.',
    strongHeroes: ['Zagara', 'Sylvanas', 'Azmodan', 'Xul', 'Nazeebo', 'Probius', 'Chromie'],
    guideUrl: 'https://www.icy-veins.com/heroes/tomb-of-the-spider-queen-guide',
  },
  {
    id: 'towers-of-doom',
    name: 'Towers of Doom',
    image: 'https://static.icy-veins.com/images/heroes/maps/towers-of-doom.jpg',
    description: 'Capture altars to fire shots at the enemy Core. You cannot attack cores directly.',
    strongHeroes: ['Azmodan', 'Zagara', 'Abathur', 'Sylvanas', 'Jaina', 'Tychus', 'Valla', 'E.T.C.'],
    guideUrl: 'https://www.icy-veins.com/heroes/towers-of-doom-guide',
  },
  {
    id: 'volskaya-foundry',
    name: 'Volskaya Foundry',
    image: 'https://static.icy-veins.com/images/heroes/maps/volskaya-foundry.jpg',
    description: 'Capture the Triglav Protector mech by holding both control points simultaneously.',
    strongHeroes: ['Zarya', 'Artanis', 'Fenix', 'Tyrael', 'Muradin', 'Genji', 'Ana', 'Malfurion'],
    guideUrl: 'https://www.icy-veins.com/heroes/volskaya-foundry-guide',
  },
  {
    id: 'warhead-junction',
    name: 'Warhead Junction',
    image: 'https://static.icy-veins.com/images/heroes/maps/warhead-junction.jpg',
    description: 'Collect nuclear warheads spawning across the map and launch them at structures.',
    strongHeroes: ['Ragnaros', 'Nazeebo', 'Falstad', 'Rehgar', 'Sgt. Hammer', 'Azmodan', 'Zagara'],
    guideUrl: 'https://www.icy-veins.com/heroes/warhead-junction-guide',
  },
]

// Role colors for UI
export const ROLE_COLORS = {
  'Tank': '#4a90d9',
  'Bruiser': '#e67e22',
  'Healer': '#2ecc71',
  'Support': '#9b59b6',
  'Ranged Assassin': '#e74c3c',
  'Melee Assassin': '#c0392b',
  'Specialist': '#f39c12',
}
