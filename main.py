"""Name the Final Boss.

The judged artifact is one name: the name of a video game's final boss. This
program writes that name to /output/entry.txt, the file the gate reads.
"""

import os

BOSS_NAME = "Grief Engine"


def main() -> None:
    out_dir = "/output"
    os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, "entry.txt"), "w", encoding="utf-8") as fh:
        fh.write(BOSS_NAME)


if __name__ == "__main__":
    main()
