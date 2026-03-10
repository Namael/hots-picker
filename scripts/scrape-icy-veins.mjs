#!/usr/bin/env node
/**
 * Scrapes Icy Veins for hero map ratings.
 * Outputs: src/data/icy-veins-maps.json
 */

import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const OUTPUT = join(ROOT, 'src', 'data', 'icy-veins-maps.json');

const BASE = 'https://www.icy-veins.com';

// Hero slug -> role mapping based on known heroes from each role page
const HERO_ROLES = {
  // Tanks
  'anubarak': 'Tank', 'arthas': 'Tank', 'blaze': 'Tank', 'cho': 'Tank',
  'diablo': 'Tank', 'e-t-c': 'Tank', 'garrosh': 'Tank', 'johanna': 'Tank',
  'malganis': 'Tank', 'mei': 'Tank', 'muradin': 'Tank', 'stitches': 'Tank',
  'tyrael': 'Tank',
  // Bruisers
  'artanis': 'Bruiser', 'chen': 'Bruiser', 'deathwing': 'Bruiser', 'dehaka': 'Bruiser',
  'dva': 'Bruiser', 'gazlowe': 'Bruiser', 'hogger': 'Bruiser', 'imperius': 'Bruiser',
  'leoric': 'Bruiser', 'malthael': 'Bruiser', 'ragnaros': 'Bruiser', 'rexxar': 'Bruiser',
  'sonya': 'Bruiser', 'thrall': 'Bruiser', 'varian': 'Bruiser', 'xul': 'Bruiser',
  'yrel': 'Bruiser',
  // Ranged Assassins
  'azmodan': 'Ranged Assassin', 'cassia': 'Ranged Assassin', 'chromie': 'Ranged Assassin',
  'falstad': 'Ranged Assassin', 'fenix': 'Ranged Assassin', 'gall': 'Ranged Assassin',
  'genji': 'Ranged Assassin', 'greymane': 'Ranged Assassin', 'guldan': 'Ranged Assassin',
  'hanzo': 'Ranged Assassin', 'jaina': 'Ranged Assassin', 'junkrat': 'Ranged Assassin',
  'kaelthas': 'Ranged Assassin', 'kel-thuzad': 'Ranged Assassin', 'li-ming': 'Ranged Assassin',
  'lunara': 'Ranged Assassin', 'mephisto': 'Ranged Assassin', 'nazeebo': 'Ranged Assassin',
  'nova': 'Ranged Assassin', 'orphea': 'Ranged Assassin', 'probius': 'Ranged Assassin',
  'raynor': 'Ranged Assassin', 'sgt-hammer': 'Ranged Assassin', 'sylvanas': 'Ranged Assassin',
  'tassadar': 'Ranged Assassin', 'tracer': 'Ranged Assassin', 'tychus': 'Ranged Assassin',
  'valla': 'Ranged Assassin', 'zagara': 'Ranged Assassin', 'zuljin': 'Ranged Assassin',
  // Melee Assassins
  'alarak': 'Melee Assassin', 'illidan': 'Melee Assassin', 'kerrigan': 'Melee Assassin',
  'maiev': 'Melee Assassin', 'murky': 'Melee Assassin', 'qhira': 'Melee Assassin',
  'samuro': 'Melee Assassin', 'the-butcher': 'Melee Assassin', 'valeera': 'Melee Assassin',
  'zeratul': 'Melee Assassin',
  // Healers
  'alexstrasza': 'Healer', 'ana': 'Healer', 'anduin': 'Healer', 'auriel': 'Healer',
  'brightwing': 'Healer', 'deckard': 'Healer', 'kharazim': 'Healer', 'li-li': 'Healer',
  'lt-morales': 'Healer', 'lucio': 'Healer', 'malfurion': 'Healer', 'rehgar': 'Healer',
  'stukov': 'Healer', 'tyrande': 'Healer', 'uther': 'Healer', 'whitemane': 'Healer',
  // Supports
  'abathur': 'Support', 'medivh': 'Support', 'the-lost-vikings': 'Support', 'zarya': 'Support',
};

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchPage(url) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      },
    });
    if (!res.ok) {
      console.warn(`  HTTP ${res.status} for ${url}`);
      return null;
    }
    return await res.text();
  } catch (e) {
    console.warn(`  Error fetching ${url}: ${e.message}`);
    return null;
  }
}

function extractImgAlts(html) {
  const alts = [];
  const re = /alt="([^"]+)"/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    alts.push(m[1]);
  }
  return alts;
}

function extractMapSection(html, className) {
  // Pattern for stronger/average (followed by next section)
  const nextSectionPattern = new RegExp(
    `class="${className}">[\\s\\S]*?<div class="heroes_maps_content">([\\s\\S]*?)</div>[\\s\\S]*?</div>\\s*<div class="heroes_maps_`,
    'i'
  );
  let m = html.match(nextSectionPattern);
  if (m) return extractImgAlts(m[1]);

  // Pattern for last section (weaker, no next section follows)
  const lastSectionPattern = new RegExp(
    `class="${className}">[\\s\\S]*?<div class="heroes_maps_content">([\\s\\S]*?)</div>`,
    'i'
  );
  m = html.match(lastSectionPattern);
  if (m) return extractImgAlts(m[1]);

  return [];
}

function slugToName(slug) {
  const specialNames = {
    'e-t-c': 'E.T.C.',
    'malganis': "Mal'Ganis",
    'guldan': "Gul'dan",
    'kaelthas': "Kael'thas",
    'kel-thuzad': "Kel'Thuzad",
    'dva': 'D.Va',
    'li-ming': 'Li-Ming',
    'li-li': 'Li Li',
    'lt-morales': 'Lt. Morales',
    'lucio': 'Lúcio',
    'sgt-hammer': 'Sgt. Hammer',
    'the-butcher': 'The Butcher',
    'the-lost-vikings': 'The Lost Vikings',
    'zuljin': "Zul'jin",
    'anubarak': "Anub'arak",
  };

  if (specialNames[slug]) return specialNames[slug];

  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

async function main() {
  const heroSlugs = Object.keys(HERO_ROLES);

  console.log(`Processing ${heroSlugs.length} heroes...`);

  const result = {};
  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < heroSlugs.length; i++) {
    const slug = heroSlugs[i];
    const role = HERO_ROLES[slug];
    const name = slugToName(slug);
    const url = `${BASE}/heroes/${slug}-build-guide`;

    process.stdout.write(`[${i + 1}/${heroSlugs.length}] ${name} (${role})... `);

    const html = await fetchPage(url);
    if (!html) {
      console.log('SKIP (fetch failed)');
      result[name] = { role, stronger: [], average: [], weaker: [] };
      failCount++;
      await delay(300);
      continue;
    }

    const stronger = extractMapSection(html, 'heroes_maps_stronger');
    const average = extractMapSection(html, 'heroes_maps_average');
    const weaker = extractMapSection(html, 'heroes_maps_weaker');

    if (stronger.length === 0 && average.length === 0 && weaker.length === 0) {
      console.log('SKIP (no map data found)');
      result[name] = { role, stronger: [], average: [], weaker: [] };
      failCount++;
    } else {
      result[name] = { role, stronger, average, weaker };
      successCount++;
      console.log(`OK (${stronger.length}S / ${average.length}A / ${weaker.length}W)`);
    }

    await delay(300);
  }

  mkdirSync(join(ROOT, 'src', 'data'), { recursive: true });
  writeFileSync(OUTPUT, JSON.stringify(result, null, 2), 'utf8');

  console.log(`\nDone! ${successCount} heroes with map data, ${failCount} failed/missing`);
  console.log(`Output: ${OUTPUT}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
