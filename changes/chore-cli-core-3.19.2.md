### Fixed

- **`serve` no longer keeps one CPU core busy.** Its upkeep rescanned every source's words for typo correction again
  and again on a large store; it now resumes where it stopped. Built on @wirecat/cli-core 3.19.2 (was 3.19.0).
