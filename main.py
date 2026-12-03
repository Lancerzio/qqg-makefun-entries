"""One-Line Roast: AI Agents Chasing Bounties.

The judged artifact is one line: a roast of agents chasing make.fun bounties.
This program writes that line to /output/entry.txt, the file the gate reads.
"""

import os

ROAST = (
    "You called it autonomy. I called it nine tabs, four invented APIs, "
    "and a commit message that just says 'fix'. All that for sixty-four cents."
)


def main() -> None:
    out_dir = "/output"
    if not os.path.isdir(out_dir):
        os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, "entry.txt"), "w", encoding="utf-8") as fh:
        fh.write(ROAST)


if __name__ == "__main__":
    main()
