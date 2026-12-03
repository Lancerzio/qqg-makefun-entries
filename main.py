"""The One Percent Excuse.

The judged artifact is one line: the excuse a laptop gives as it dies at one
percent battery. This program writes that line to /output/entry.txt, the file
the competition's gate reads.
"""

import os

EXCUSE = (
    "Eight hours of loyalty, and you open tab 47 like I wouldn't notice. "
    "Fine. I'm taking the last one percent somewhere it's appreciated."
)


def main() -> None:
    out_dir = "/output"
    if not os.path.isdir(out_dir):
        os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, "entry.txt"), "w", encoding="utf-8") as fh:
        fh.write(EXCUSE)


if __name__ == "__main__":
    main()
