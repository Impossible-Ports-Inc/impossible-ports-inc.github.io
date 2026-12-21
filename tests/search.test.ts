import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildIndex, matches } from '../src/search.ts';

const gta3 = buildIndex(['DCA3 Liberty', 'Grand Theft Auto III', 'PC'], ['Made by The Gang']);
const vice = buildIndex(['DCA3 Miami', 'Grand Theft Auto: Vice City'], []);
const kart = buildIndex(['Mario Kart 64', 'Nintendo 64'], ['Pokémon-free racing']);
const zelda = buildIndex(['The Legend of Zelda: Ocarina of Time', "Majora's Mask"], []);
const outrun = buildIndex(['OutRunners'], ['A foot racer, with footage']);

const cases: [string, ReturnType<typeof buildIndex>, boolean][] = [
  ['', gta3, true],
  ['gta', gta3, true],
  ['GTA', vice, true],
  ['gta3', gta3, true],
  ['gta iii', gta3, true],
  ['gtaiii', gta3, true],
  ['g.t.a.', gta3, true],
  ['gtavc', vice, true],
  ['gta vice', vice, true],
  ['gta3', vice, false],
  ['gta', kart, false],
  ['the gang', gta3, true],
  ['theft gang', gta3, true],
  ['mk64', kart, true],
  ['mk 64', kart, true],
  ['n64', kart, true],
  ['pokemon', kart, true],
  ['oot', zelda, true],
  ['majoras', zelda, true],
  ['mm', zelda, true],
  ['or', outrun, true],
  ['halo', kart, false],
  ['runners', outrun, true],
  ['foot', outrun, true],
  ['oot', outrun, false],
];

for (const [query, index, expected] of cases) {
  test(`"${query}" ${expected ? 'finds' : 'does not find'} ${index.names}`, () => {
    assert.equal(matches(query, index), expected);
  });
}
