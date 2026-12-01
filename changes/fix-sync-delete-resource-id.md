### Fixed

- **A sync and `mirrors conflicts resolve` delete or replace a Disk file only while it is still the file the mirror
  knows.** Before a file goes to the Disk's trash, its `resource_id` is compared with the one the mirror saved at the
  last sync, or with the one this run listed. A different file at that path, even with the same content, is kept and
  reported as a conflict (`mirror.remote-replaced`). Before, the delete went by path and md5 alone, and a resolution
  that deleted the Disk file was refused every time. A replace checks the id too, once more after the new content is
  uploaded. See [Where deleted files go](../docs/mirrors.md#where-deleted-files-go).
- **Built on @wirecat/cli-core 3.8.1** (was 3.6.3), which passes the saved id to these checks.
