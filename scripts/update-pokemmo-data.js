#!/usr/bin/env node
/**
 * Update PokeMMO Data Script
 *
 * Downloads latest data from:
 * - PokeMMO-Tools/pokemmo-data (items, moves, monster, pokedex)
 * - PokeMMOHub (location/catch rate data via scraping)
 *
 * Usage:
 *   node scripts/update-pokemmo-data.js [--all|--items|--moves|--locations]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.join(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'src', 'utils', 'constants');

// PokeMMO-Tools repository raw URLs
const POKEMMO_TOOLS_BASE = 'https://raw.githubusercontent.com/PokeMMO-Tools/pokemmo-data/main/data';
const SOURCES = {
  'items': `${POKEMMO_TOOLS_BASE}/items.json`,
  'moves': `${POKEMMO_TOOLS_BASE}/moves.json`,
  'monster': `${POKEMMO_TOOLS_BASE}/monster.json`,
  'pokedex': `${POKEMMO_TOOLS_BASE}/pokedex.json`,
  'items-berry': `${POKEMMO_TOOLS_BASE}/items-berry.json`,
  'items-cosmetic': `${POKEMMO_TOOLS_BASE}/items-cosmetic.json`,
};

// Ensure data directory exists
fs.mkdirSync(DATA_DIR, { recursive: true });

async function fetchJson(url) {
  console.log(`📥 Fetching: ${url}`);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

async function downloadFile(name, url, filename) {
  try {
    const data = await fetchJson(url);
    const outputPath = path.join(DATA_DIR, filename);
    fs.writeFileSync(outputPath, JSON.stringify(data, null, 2));
    console.log(`✅ Saved: ${filename} (${data.length || Object.keys(data).length} entries)`);
    return true;
  } catch (error) {
    console.error(`❌ Failed to download ${name}:`, error.message);
    return false;
  }
}

async function updateItems() {
  return downloadFile('items', SOURCES.items, 'pokemmo-items.json');
}

async function updateMoves() {
  return downloadFile('moves', SOURCES.moves, 'pokemmo-moves.json');
}

async function updateMonster() {
  return downloadFile('monster', SOURCES.monster, 'pokemmo-monster.json');
}

async function updatePokedex() {
  return downloadFile('pokedex', SOURCES.pokedex, 'pokemmo-pokedex.json');
}

async function updateBerries() {
  return downloadFile('berries', SOURCES['items-berry'], 'pokemmo-items-berry.json');
}

async function updateCosmetics() {
  return downloadFile('cosmetics', SOURCES['items-cosmetic'], 'pokemmo-items-cosmetic.json');
}

async function updateLocations() {
  console.log('⚠️  Location data requires scraping PokeMMOHub.com');
  console.log('   Consider using the 3s-PokeMMO-Tool scraper or implementing your own.');
  console.log('   See: https://github.com/muphy09/3s-PokeMMO-Tool/blob/main/tools/ingest-pokemmohub.js');
  return false;
}

async function main() {
  const args = process.argv.slice(2);
  const target = args[0] || '--all';

  console.log('🔄 PokeMMO Data Updater\n');

  const tasks = {
    '--all': async () => {
      await updateItems();
      await updateMoves();
      await updateMonster();
      await updatePokedex();
      await updateBerries();
      await updateCosmetics();
    },
    '--items': updateItems,
    '--moves': updateMoves,
    '--monster': updateMonster,
    '--pokedex': updatePokedex,
    '--berries': updateBerries,
    '--cosmetics': updateCosmetics,
    '--locations': updateLocations,
  };

  const task = tasks[target];
  if (!task) {
    console.error(`❌ Unknown target: ${target}`);
    console.log('\nAvailable targets:');
    console.log('  --all         Download all data files');
    console.log('  --items       Download items.json');
    console.log('  --moves       Download moves.json');
    console.log('  --monster     Download monster.json (Pokemon species)');
    console.log('  --pokedex     Download pokedex.json');
    console.log('  --berries     Download items-berry.json');
    console.log('  --cosmetics   Download items-cosmetic.json');
    console.log('  --locations   Info about location data');
    process.exit(1);
  }

  await task();
  console.log('\n✨ Done!');
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
