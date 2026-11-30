### Fixed

- **A sync deletes a Disk file only while it is still the file the sync listed.** Before it moves a file to the
  Disk's trash, it compares the file's `resource_id` with the one it listed. A different file at that path, even with
  the same content, or one this run did not list, is kept and reported as a conflict (`mirror.remote-replaced`).
  Before, the delete went by path and md5 alone. See [Where deleted files go](../docs/mirrors.md#where-deleted-files-go).
