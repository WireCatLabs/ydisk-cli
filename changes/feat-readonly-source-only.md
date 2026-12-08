### Changed — may break callers

- **`readonly` now stops only a change on the Disk** (cli-core 3.18.0). `files download` without `--output`, which
  only answers a file's text, runs where `files.download` is `readonly`, in a terminal and over MCP through
  `ydisk_read` alike; before, both refused it. Local tags, notes and exports run under `readonly` too. Uploads,
  moves, deletes, links and other changes on the Disk stay refused. `ydisk_write` refuses a command that changes only
  this computer and names `ydisk_read`.

### Fixed

- **A file over the size limit tells who can raise it.** The reason in `status` said "configure
  `MESSAGING_ATTACHMENT_MAX_MIB`", which an agent over MCP cannot do; it now says the owner raises it and restarts the
  MCP server.
