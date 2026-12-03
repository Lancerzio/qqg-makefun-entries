"""The One-Line Laugh-Off.

The judged artifact is one funny line on any topic. This program writes it to
/output/entry.txt, the file the competition's gate reads.
"""

from pathlib import Path

# One breath, one turn: the phone's warning is answered by a second phone.
LINE = "My phone warned me my screen time was up, so I put it down and picked up my other phone."

OUT_DIR = Path("/output")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "entry.txt").write_text(LINE, encoding="utf-8")


if __name__ == "__main__":
    main()