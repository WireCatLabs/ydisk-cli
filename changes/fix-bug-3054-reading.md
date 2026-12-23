### Changed — may break callers

- **`files list` and `folders browse` refuse a file** with `validation_error`. Given a file's path, they answered an empty
  list, as for an empty folder. Watch for: a script that passes a file's path gets an error.
- **A text of more than 1,000,000 characters is named among the skipped files.** `sync` saved its start and called the
  file complete, so a search for words near its end found nothing and did not say why. Watch for:
  such a file is found by its name only, also one that was copied before, from the next time `sync` reads it.
