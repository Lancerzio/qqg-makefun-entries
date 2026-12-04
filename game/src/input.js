// The keyboard and the mouse both drive the same three moves: take a letter,
// take one back, play the word. Nothing else in the page listens to them.

export function bindKeys(game, actions) {
  const onKey = (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (key === 'Enter') {
      event.preventDefault();
      actions.submit();
      return;
    }
    if (key === 'Backspace') {
      event.preventDefault();
      actions.back();
      return;
    }
    if (key === 'Escape') {
      event.preventDefault();
      actions.clear();
      return;
    }
    if (key.length === 1 && /[a-z]/i.test(key)) {
      actions.letter(key.toLowerCase());
    }
  };
  window.addEventListener('keydown', onKey);
  return () => window.removeEventListener('keydown', onKey);
}