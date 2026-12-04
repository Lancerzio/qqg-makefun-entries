// Boots the page, wires the game object to the keyboard and to each screen's
// buttons, and redraws after every move. ?demo=… opens one frame for screenshots.

import { bindKeys } from './input.js';
import { render } from './render.js';
import {
  createGame,
  startRound,
  pushLetter,
  popLetter,
  clearTyping,
  submitWord,
  finishRound,
  nextRound,
} from './state.js';

const root = document.getElementById('app');
const game = createGame();

const actions = {
  start() {
    startRound(game);
    redraw();
  },
  letter(letter) {
    if (game.screen !== 'play') return;
    pushLetter(game, letter);
    redraw();
  },
  back() {
    popLetter(game);
    redraw();
  },
  clear() {
    clearTyping(game);
    redraw();
  },
  submit() {
    if (game.screen !== 'play') return;
    submitWord(game);
    redraw();
  },
  finish() {
    if (game.screen !== 'play') return;
    finishRound(game);
    redraw();
  },
  next() {
    nextRound(game);
    redraw();
  },
  restart() {
    Object.assign(game, createGame(game.seed + 1));
    redraw();
  },
};

function redraw() {
  render(root, game, actions);
}

bindKeys(game, actions);

// A screenshot frame is the game itself, played: each demo sets a bank and the
// words played so far, then draws. Nothing here changes how a real game runs.
const phrase = (words) => {
  for (const word of words) {
    clearTyping(game);
    for (const ch of word) pushLetter(game, ch);
    submitWord(game);
  }
};

const demos = {
  title() {},
  play() {
    startRound(game, ['d', 'm', 'n', 'p', 'r', 's', 't']);
    phrase(['storm', 'mint']);
    for (const ch of 'tren') pushLetter(game, ch);
  },
  end() {
    startRound(game, ['d', 'm', 'n', 'p', 'r', 's', 't']);
    phrase(['storm', 'mint', 'trend']);
    finishRound(game);
  },
  final() {
    startRound(game, ['d', 'm', 'n', 'p', 'r', 's', 't']);
    phrase(['storm', 'mint', 'trend']);
    finishRound(game);
    nextRound(game, ['b', 'c', 'g', 'l', 'r', 's', 't']);
    phrase(['blast', 'tab', 'grab']);
    finishRound(game);
    nextRound(game, ['c', 'g', 'h', 'l', 'p', 's', 'w']);
    phrase(['clasp', 'plow', 'wag']);
    finishRound(game);
  },
};

const demo = new URLSearchParams(window.location.search).get('demo');
if (demo && demos[demo]) demos[demo]();

redraw();