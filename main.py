"""The Worst Excuse for Replying k to a Three-Paragraph Message.

The judged artifact is one line: the excuse for answering a long, heartfelt
message with a single "k". This program writes that line to /output/entry.txt,
the file the competition's gate reads.
"""

from pathlib import Path

# A sincere excuse that still refuses to spend a third letter on the reply.
LINE = (
    "Honestly? I agreed with the first two paragraphs and ran out of budget "
    "for a third letter."
)

OUT_DIR = Path("/output")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "entry.txt").write_text(LINE, encoding="utf-8")


if __name__ == "__main__":
    main()