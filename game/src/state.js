// The game's state: three rounds, each with its own bank and vault. Everything a
// screen needs to draw itself lives in one plain object, so a round can be replayed
// exactly and the demo screenshots are the game's own frames.

import { drawBank, makeRandom } from './deck.js';
import { VAULT_CHARGES, judgeWord } from './rules.js';

export const ROUNDS = 3;

export function createGame(seed = 20261204) {
  return {
    seed,
    next: makeRandom(seed),
    screen: 'title',
    roundIndex: 0,
    total: 0,
    rounds: [],
    typing: '',
    message: { text: '', kind: '' },
    round: null,
  };
}

/** The letters a round starts with: a drawn bank, or the ones a demo run hands in. */
export function startRound(game, bank = null) {
  const letters = bank ? [...bank].sort() : drawBank(game.next);
  game.round = { number: game.roundIndex + 1, bank: letters, vault: VAULT_CHARGES, words: [] };
  game.typing = '';
  game.message = { text: 'Type a word, or click the letters.', kind: '' };
  game.screen = 'play';
  return game.round;
}

export function pushLetter(game, letter) {
  const ch = String(letter).toLowerCase();
  if (!/^[a-z]$/.test(ch)) return false;
  if (game.round.words.length >= 99) return false;
  if (game.typing.length >= 6) return false;
  game.typing += ch;
  return true;
}

export function popLetter(game) {
  if (game.typing.length === 0) return;
  game.typing = game.typing.slice(0, -1);
}

export function clearTyping(game) {
  game.typing = '';
}

/** Play the typed word. Returns the judgement so the caller can flash feedback. */
export function submitWord(game) {
  const verdict = judgeWord(game.typing, game.round);
  if (!verdict.ok) {
    game.message = { text: verdict.hint, kind: 'bad' };
    return verdict;
  }
  game.round.words.push({ word: verdict.word, score: verdict.score, chain: verdict.chain });
  game.round.vault -= verdict.vowels;
  game.total += verdict.score;
  game.typing = '';
  const chain = verdict.chain ? ' — chain bonus!' : '';
  game.message = { text: `+${verdict.score} for ${verdict.word}${chain}`, kind: 'good' };
  if (game.round.vault === 0) {
    game.message = { text: `+${verdict.score} — the vault is empty. Round over.`, kind: 'good' };
    finishRound(game);
  }
  return verdict;
}

export function finishRound(game) {
  const round = game.round;
  if (!round || round.closed) return;
  round.closed = true;
  round.score = round.words.reduce((sum, entry) => sum + entry.score, 0);
  round.best = round.words.reduce((best, entry) => (entry.score > (best?.score ?? 0) ? entry : best), null);
  game.rounds.push(round);
  game.screen = game.roundIndex + 1 >= ROUNDS ? 'final' : 'round-end';
}

export function nextRound(game, bank = null) {
  game.roundIndex += 1;
  startRound(game, bank);
  return game.round;
}

export function rankFor(total) {
  if (total >= 260) return { title: 'Vowel Sovereign', note: 'the vault bowed to you' };
  if (total >= 180) return { title: 'Word Alchemist', note: 'every vowel paid its way' };
  if (total >= 110) return { title: 'Logophile', note: 'a clean, chained run' };
  if (total >= 60) return { title: 'Apprentice', note: 'the chains are forming' };
  return { title: 'Letter Scout', note: 'a first look inside the vault' };
}