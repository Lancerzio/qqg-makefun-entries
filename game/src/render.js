// Every screen is drawn from the game object alone: the title and its rules, a round
// in play, a round's reckoning, and the run's final rank.

import { VAULT_CHARGES, MAX_WORD } from './rules.js';
import { ROUNDS, rankFor } from './state.js';
import { wordCount } from './words.js';

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
};

const screen = (...children) => {
  const wrap = el('div', 'screen');
  for (const child of children) wrap.append(child);
  return wrap;
};

function titleScreen(game, actions) {
  const head = el('div', 'title-wrap');
  const logo = el('h1', 'logo');
  logo.append('Vowel ', Object.assign(el('em'), { textContent: 'Vault' }));
  const tagline = el('p', 'tagline', 'Seven consonants you may spend forever. Three vowels you may not.');
  head.append(logo, tagline);

  const rules = el('div', 'rules');
  const rule = (title, figure, body) => {
    const box = el('div', 'rule');
    box.append(el('h3', null, title), el('div', 'figure', figure), el('p', null, body));
    return box;
  };
  rules.append(
    rule('The bank', '7 consonants', 'A fresh bank every round, and you may use its letters as often as you like.'),
    rule('The vault', '3 vowels', 'Every vowel in a word is spent from the vault, for good.'),
    rule('The chain', '×1.5', 'Start a word with the last letter of the one before it.'),
  );

  const keys = el('div', 'keys');
  for (const [keysText, what] of [
    ['A–Z', 'type a letter'],
    ['Click', 'take a letter from the bank'],
    ['Enter', 'play the word'],
    ['Backspace', 'take one back'],
    ['Finish round', 'bank what you have'],
  ]) {
    const chip = el('div', 'key');
    chip.append(el('b', null, keysText), document.createTextNode(` ${what}`));
    keys.append(chip);
  }

  const row = el('div', 'start-row');
  const start = el('button', 'primary', 'Open the vault');
  start.addEventListener('click', actions.start);
  row.append(start);

  const scoring = el('p', 'scoreline', 'Scoring: 3 letters 6 · 4 letters 12 · 5 letters 20 · 6 letters 30 · chain ×1.5');
  return screen(head, rules, keys, row, scoring);
}

function playScreen(game, actions) {
  const round = game.round;

  const hud = el('div', 'hud');
  const brand = el('div', 'brand');
  brand.append('Vowel ', Object.assign(el('span'), { textContent: 'Vault' }));
  const dots = el('div', 'rounds');
  for (let i = 0; i < ROUNDS; i += 1) {
    const cls = i < game.roundIndex ? 'dot done' : i === game.roundIndex ? 'dot now' : 'dot';
    dots.append(el('div', cls));
  }
  const meta = el('div', 'meta');
  const scoreBox = el('div');
  scoreBox.append(el('b', null, String(game.total)), document.createTextNode('score'));
  const roundBox = el('div');
  roundBox.append(el('b', null, `${round.number}/${ROUNDS}`), document.createTextNode('round'));
  meta.append(scoreBox, roundBox);
  hud.append(brand, dots, meta);

  const board = el('div', 'board');

  const bank = el('div', 'bank');
  for (const letter of round.bank) {
    const tile = el('button', 'tile', letter);
    tile.title = `Take ${letter.toUpperCase()}`;
    tile.addEventListener('click', () => actions.letter(letter));
    bank.append(tile);
  }

  const vault = el('div', 'vault');
  vault.append(el('span', 'label', 'Vowels left'));
  for (let i = 0; i < VAULT_CHARGES; i += 1) {
    vault.append(el('div', i < round.vault ? 'gem' : 'gem gone'));
  }

  const entry = el('div', 'entry');
  const slots = Math.max(3, Math.min(MAX_WORD, game.typing.length + 1));
  for (let i = 0; i < slots; i += 1) {
    const ch = game.typing[i] ?? '';
    const isVowel = 'aeiou'.includes(ch) && ch !== '';
    entry.append(el('div', ch ? `slot filled${isVowel ? ' vowel' : ''}` : 'slot', ch));
  }

  const msg = el('div', `msg${game.message.kind ? ` ${game.message.kind}` : ''}`, game.message.text);

  const chain = el('div', 'chain');
  const previous = round.words[round.words.length - 1];
  if (previous) {
    chain.append(el('span', null, 'Chain'));
    for (const entry of round.words.slice(-3)) {
      chain.append(el('span', 'w', entry.word));
      chain.append(el('span', 'arrow', entry.chain ? '→' : '·'));
    }
    chain.append(el('span', 'w', `${previous.word.slice(-1)}…`));
    chain.append(el('span', 'bonus', `start with ${previous.word.slice(-1).toUpperCase()} for ×1.5`));
  } else {
    chain.append(el('span', null, 'Chain'), el('span', 'w', '—'), el('span', null, 'start one: your next word opens the chain'));
  }

  const words = el('div', 'words');
  for (const entryWord of round.words) {
    const chip = el('div', 'chip', entryWord.word);
    chip.append(el('b', null, `+${entryWord.score}`));
    words.append(chip);
  }

  board.append(bank, vault, entry, msg, words, chain);

  const foot = el('div', 'foot');
  foot.append(el('div', null, `Word book: ${wordCount} words · Type a word from your bank and press Enter`));
  const finish = el('button', null, 'Finish round');
  finish.addEventListener('click', actions.finish);
  foot.append(finish);

  return screen(hud, board, foot);
}

function roundEndScreen(game, actions) {
  const round = game.rounds[game.rounds.length - 1];
  const summary = el('div', 'summary');
  summary.append(el('h2', null, `Round ${round.number}`));
  summary.append(el('div', 'sub', 'The vault closed with what you banked.'));

  const stats = el('div', 'stat-row');
  const stat = (value, label) => {
    const box = el('div', 'stat');
    box.append(el('b', null, String(value)), el('span', null, label));
    stats.append(box);
  };
  stat(round.score, 'round score');
  stat(round.words.length, 'words');
  stat(round.best ? round.best.word : '—', 'best word');
  summary.append(stats);

  const words = el('div', 'words');
  for (const entry of round.words) {
    const chip = el('div', 'chip', entry.word);
    chip.append(el('b', null, `+${entry.score}`));
    words.append(chip);
  }
  summary.append(words);

  const row = el('div', 'start-row');
  row.style.marginTop = '26px';
  const next = el('button', 'primary', `Round ${round.number + 1}: a new bank`);
  next.addEventListener('click', actions.next);
  row.append(next);
  summary.append(row);

  return screen(summary);
}

function finalScreen(game, actions) {
  const rank = rankFor(game.total);
  const summary = el('div', 'summary final');
  summary.append(el('h2', null, 'The vault is sealed'));
  const rankLine = el('div', 'rank', rank.title);
  summary.append(rankLine);
  summary.append(el('div', 'sub', rank.note));

  const stats = el('div', 'stat-row');
  const stat = (value, label) => {
    const box = el('div', 'stat');
    box.append(el('b', null, String(value)), el('span', null, label));
    stats.append(box);
  };
  const words = game.rounds.flatMap((round) => round.words);
  stat(game.total, 'total score');
  stat(words.length, 'words played');
  stat(words.reduce((best, entry) => (entry.score > best.score ? entry : best), { word: '—', score: 0 }).word, 'best word');
  summary.append(stats);

  const perRound = el('div', 'words');
  for (const round of game.rounds) {
    perRound.append(el('div', 'chip', `Round ${round.number}: ${round.score}`));
  }
  summary.append(perRound);

  const row = el('div', 'start-row');
  row.style.marginTop = '26px';
  const again = el('button', 'primary', 'Play again');
  again.addEventListener('click', actions.restart);
  row.append(again);
  summary.append(row);

  return screen(summary);
}

export function render(root, game, actions) {
  const view =
    game.screen === 'play'
      ? playScreen(game, actions)
      : game.screen === 'round-end'
        ? roundEndScreen(game, actions)
        : game.screen === 'final'
          ? finalScreen(game, actions)
          : titleScreen(game, actions);
  root.replaceChildren(view);
}