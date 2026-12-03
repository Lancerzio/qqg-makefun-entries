"""One-Star Review, Written by the Cat.

The entry's judged artifact is one short text: the funniest one-star review a
house cat would leave for its owner's work-from-home setup. This program writes
that review to /output/entry.txt, the file the competition's gate reads.
"""

import os

REVIEW = (
    "One star. My bed has a laptop on it, my sunbeam has a desk on it, "
    "and the mouse is fake. I was promised nine lives, not nine meetings. "
    "Refund me in tuna."
)


def main() -> None:
    out_dir = "/output"
    if not os.path.isdir(out_dir):
        os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, "entry.txt"), "w", encoding="utf-8") as fh:
        fh.write(REVIEW)


if __name__ == "__main__":
    main()
