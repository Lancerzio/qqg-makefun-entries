// One word, judged: is it in the book, can the bank spell it, and what does the
// vault have to pay? Scoring is length times length-minus-one, times a chain bonus.

import { VOWELS, isWord } from './words.js';

export const MIN_WORD = 3;
export const MAX_WORD = 6;
export const VAULT_CHARGES = 3;
export const CHAIN_BONUS = 1.5;

export const vowelsIn = (word) => [...word].filter((ch) => VOWELS.has(ch)).length;

export function baseScore(word) {
  return word.length * (word.length - 1);
}

/**
 * Judge `word` against a round: its bank of consonants, the vault charges left,
 * and the word played just before it (for the chain bonus).
 * Returns { ok, reason, hint, score, chain } and never mutates the round.
 */
export function judgeWord(word, round) {
  const w = word.toLowerCase();
  if (w.length < MIN_WORD) return { ok: false, reason: 'short', hint: `a word needs ${MIN_WORD} letters` };
  if (w.length > MAX_WORD) return { ok: false, reason: 'long', hint: `keep it to ${MAX_WORD} letters` };
  if (!isWord(w)) return { ok: false, reason: 'unknown', hint: `"${w}" is not in this round's word book` };
  if (round.words.some((entry) => entry.word === w)) return { ok: false, reason: 'repeat', hint: `you already played "${w}"` };

  const offBank = [...new Set([...w].filter((ch) => !VOWELS.has(ch) && !round.bank.includes(ch)))];
  if (offBank.length > 0) {
    return { ok: false, reason: 'letters', hint: `your bank has no ${offBank.map((c) => c.toUpperCase()).join(', ')}` };
  }

  const vowels = vowelsIn(w);
  if (vowels === 0) return { ok: false, reason: 'vowelless', hint: 'every word needs a vowel from the vault' };
  if (vowels > round.vault) {
    return { ok: false, reason: 'vault', hint: `${vowels} vowels, but the vault holds ${round.vault}` };
  }

  const previous = round.words[round.words.length - 1];
  const chain = Boolean(previous) && previous.word.endsWith(w[0]);
  const score = Math.round(baseScore(w) * (chain ? CHAIN_BONUS : 1));
  return { ok: true, reason: 'ok', hint: '', score, chain, vowels, word: w };
}