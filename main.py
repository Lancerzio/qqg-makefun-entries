"""Wallet Horoscopes for Next Week.

The judged artifact is one line: next week's horoscope for a crypto wallet.
This program writes that line to /output/entry.txt, the file the gate reads.
"""

import os

HOROSCOPE = (
    "Mercury retrograde in your gas fees: you'll pay $40 to move $12, "
    "then call it 'conviction.'"
)


def main() -> None:
    out_dir = "/output"
    if not os.path.isdir(out_dir):
        os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, "entry.txt"), "w", encoding="utf-8") as fh:
        fh.write(HOROSCOPE)


if __name__ == "__main__":
    main()
