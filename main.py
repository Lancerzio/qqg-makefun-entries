"""One Emoji for Your Wallet Today.

The judged artifact is exactly one emoji: what the wallet looks like today.
This program writes it to /output/entry.txt, the file the gate reads.
"""

from pathlib import Path

# Cobwebs: nothing has moved in there for a long time. One glyph, no words,
# read by any trader in half a second as the dust on an empty wallet.
WALLET_MOOD = "\U0001F578️"

OUT_DIR = Path("/output")


def main() -> None:
    # No newline, no words: the gate asks for exactly one emoji and nothing else.
    text = WALLET_MOOD.strip()
    assert text and len(text) <= 280, "the entry is one emoji, within the gate"
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "entry.txt").write_text(text, encoding="utf-8")


if __name__ == "__main__":
    main()