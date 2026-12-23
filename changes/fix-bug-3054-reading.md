### Fixed

- **A text of more than 1,000,000 characters is named among the skipped files.** `sync` saved its start and called the
  file complete, so a search for words near its end found nothing and did not say why. Its name is still found.
- **`files list` and `folders browse` refuse a file.** Given a file's path, they answered an empty list, as for an empty
  folder.
