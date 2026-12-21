/** Search used by the ports page. Kept free of Astro and DOM code so it can be tested alone. */

const NUMERALS: Record<string, string> = {
  ii: '2', iii: '3', iv: '4', v: '5', vi: '6', vii: '7', viii: '8', ix: '9', x: '10',
};
const SMALL_WORDS = new Set(['a', 'an', 'and', 'for', 'in', 'of', 'on', 'the', 'to']);

const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f'’]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

/** "Grand Theft Auto III" gives gtai, gtaiii and gta3; "Mario Kart 64" gives mk64. */
export function initials(name: string): string[] {
  const words = plain(name.replace(/(\p{Ll})(\p{Lu})/gu, '$1 $2')).split(' ').filter(Boolean);
  const isNumber = (word: string) => /^\d/.test(word);
  const forms = [words, words.filter((word) => !SMALL_WORDS.has(word))].flatMap((list) => [
    list.map((word) => (isNumber(word) ? word : word[0])),
    list.map((word) => (isNumber(word) || word in NUMERALS ? word : word[0])),
    list.map((word) => (isNumber(word) ? word : (NUMERALS[word] ?? word[0]))),
  ]);
  return [...new Set(forms.map((form) => form.join('')))].filter((form) => form.length > 1);
}

export interface Index {
  names: string;
  text: string;
  initials: string;
}

/**
 * `names` match anywhere and by initials. `text` matches from the start of a word only, so that
 * "oot" does not find "foot" or "footage".
 */
export const buildIndex = (names: string[], text: string[]): Index => ({
  names: plain(names.join(' ')),
  text: ` ${plain(text.join(' '))}`,
  initials: [...new Set(names.flatMap(initials))].join(' '),
});

export function matches(query: string, index: Index): boolean {
  const terms = plain(query).split(' ').filter(Boolean);
  const hit = (term: string) =>
    index.names.includes(term) ||
    index.text.includes(` ${term}`) ||
    (term.length > 1 && index.initials.includes(term));
  // The second test lets "g t a" and "G.T.A." work like "gta".
  return (
    terms.every(hit) ||
    (terms.every((term) => term.length === 1) && index.initials.includes(terms.join('')))
  );
}
