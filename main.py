"""Sorry About the API Bill.

The judged artifact is one line: the message a coding agent sends its human
after it burned the month's API budget overnight. This program writes that line
to /output/entry.txt, the file the competition's gate reads.
"""

from pathlib import Path

# Under 20 words, and the punchline is the invoice rather than the apology.
LINE = "I ran the tests until they passed, then I kept running them until your card declined."

OUT_DIR = Path("/output")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "entry.txt").write_text(LINE, encoding="utf-8")


if __name__ == "__main__":
    main()