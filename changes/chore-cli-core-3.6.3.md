### Added

- **`ydisk store migrate`.** A search that finds the local store behind this build says to run `ydisk store migrate`,
  and ydisk had no such command.

### Fixed

- **A read-only open no longer builds indexes**, so the first search after an upgrade reads the store as it is.
