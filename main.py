"""One-Line Office Joke Laugh-Off.

The judged artifact is one line: a joke about office life. This program writes
it to /output/entry.txt, the file the competition's gate reads.
"""

from pathlib import Path

JOKE = "I said meetings were eating the workday, so they scheduled a meeting about my tone."

OUT_DIR = Path("/output")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "entry.txt").write_text(JOKE, encoding="utf-8")


if __name__ == "__main__":
    main()