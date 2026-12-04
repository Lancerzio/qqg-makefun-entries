// The bank: seven consonants a round, drawn from a weighted bag so common letters
// turn up far more often than q, x and z. A round's letters never change once drawn.

const WEIGHTED_CONSONANTS = [
  ...'ssssssttttttllllllnnnnnnrrrrrr'.split(''),
  ...'ccccccdddddmmmmmppppphhhh'.split(''),
  ...'ggggbbbbffffwwwwyyy'.split(''),
  ...'vvkkjjxxqz'.split(''),
];

export const BANK_SIZE = 7;

export function makeRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function drawBank(next, size = BANK_SIZE) {
  const bag = [...WEIGHTED_CONSONANTS];
  const letters = [];
  while (letters.length < size && bag.length > 0) {
    const at = Math.floor(next() * bag.length);
    letters.push(bag.splice(at, 1)[0]);
  }
  return letters.sort();
}