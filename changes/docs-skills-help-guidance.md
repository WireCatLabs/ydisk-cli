### Fixed

- **The agent skill is shorter and starts with `wcat search all`.** `SKILL.md` keeps the typical flow, the
  boundaries and the common mistakes; editing a file in place is in `ydisk skill show editing`, mirrored folders in
  `ydisk skill show mirrors`. Agents search with wcat first and use `ydisk`'s own search when wcat is not installed.
- **`ydisk --help` lists what you can do and where to start** (`ydisk personal session start`).
