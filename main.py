"""Name the Final Boss.

The judged artifact is one name: the name of a video game's final boss. This
program writes that name to /output/entry.txt, the file the gate reads.
"""

from pathlib import Path

# Two words, said aloud the way a last encounter's title is: it hints at scale
# and menace (an engine that runs on grief) without explaining itself, and it
# is not a blend of the usual fantasy or sci-fi name parts.
BOSS_NAME = "Grief Engine"

OUT_DIR = Path("/output")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "entry.txt").write_text(BOSS_NAME, encoding="utf-8")


if __name__ == "__main__":
    main()
