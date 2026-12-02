### Fixed

- **Times show in your computer's zone, with its offset** (`2026-01-15 00:30 +01:00`), in text output and compact
  rows. `--json` keeps the UTC fields and adds a `<field>_local` beside each, plus `meta.timezone`.
- **Built on @wirecat/cli-core 3.9.0 and @wirecat/cli-base 3.2.1** (were 3.8.1 and 3.1.4). The first `--help` screen
  is shorter, and the API skill reference lists each group's commands at its top.
