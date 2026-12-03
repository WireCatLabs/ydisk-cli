### Fixed

- **ydisk reads and writes the store the other WireCat tools now use.** cli-core 3.12.0 moves the store to version 89
  (notifications), and a CLI on an older cli-core cannot read a store a newer one has migrated. A sync started from
  WireCat Desktop prints progress lines that Desktop shows. A note now carries its `author`. Built on
  @wirecat/cli-core 3.12.0 and @wirecat/cli-base 3.2.5 (were 3.9.0 and 3.2.4).
