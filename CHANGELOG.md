# Changelog

Notable changes to `@wirecat/yandex-disk-cli`. One section per version, newest first.

## 0.15.0 — 14.12.2026

### Changed — may break callers

- **A locked or unreachable keyring is its own error, never "not signed in"** (cli-core 3.22.0, cli-base 3.8.0). The
  command fails with `provider_unavailable` and reason `credentials.unreachable` (exit 12) and asks to unlock the
  keyring. It was `configuration_error` with `keyring.unreachable` (exit 3). Watch for: a script that matched the old
  reason or exit 3 must match the new ones.

## 0.14.1 — 09.12.2026

### Fixed

- **`serve` no longer keeps one CPU core busy.** Its upkeep rescanned every source's words for typo correction again
  and again on a large store; it now resumes where it stopped. Built on @wirecat/cli-core 3.19.2 (was 3.19.0).

## 0.14.0 — 08.12.2026

### Changed — may break callers

- **Rename `YDISK_*` to `WCYDISK_*`.** From this release ydisk reads only the `WCYDISK_` names (`WCYDISK_PROFILE`,
  `WCYDISK_READ_ONLY`, `WCYDISK_TOKEN`, `WCYDISK_CONFIG_DIR`, `WCYDISK_STATE_DIR`, `WCYDISK_CACHE_DIR`,
  `WCYDISK_NO_UPDATE_CHECK`); the old `YDISK_*` names do nothing. Rename them in your shell profile, scripts, cron jobs
  and systemd units. Restart a running `mcp serve` or `mcp server start`.

### Fixed

- **An MCP call answers as the same command in a terminal** (cli-core 3.19.0): the same refusals with the owner's fix
  line, MCP field names in errors, option defaults in the tool schemas, and a command kept off MCP says that the owner
  runs it in a terminal.

## 0.13.0 — 08.12.2026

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

## 0.12.6 — 08.12.2026

### Added

- **Search by meaning embeds on the GPU, 3-5x faster where a GPU answers.** `embeddinggemma-gpu` is the default text
  model now. The first use downloads it (334 MB) and llama.cpp (46-89 MB). The store moves to it one part per sync,
  and search reads the earlier vectors until the move is done. A model chosen with `models set` never moves.
- **Write switches.** `ydisk config set writes off` stops ydisk's writes, `ydisk config set writes.all off` stops
  every WireCat tool's. A refused write names the line the owner runs to allow it.
- **`sync` makes what it saved findable by meaning**, within its time limit; `--embed` is no longer needed.
- **A long document's hit shows the passage that holds the asked words**, not the document's first lines.
- **The MCP server runs calls side by side**: a search no longer waits behind a sync.
- **`mcp add hermes`** adds ydisk's MCP server to Hermes Agent.

### Fixed

- **ydisk and wcat no longer embed one shared store again and again.** wcat moves a shared store to the new default
  model and drops the old vectors. ydisk on the older core embedded them again, in a loop with wcat. ydisk also reads
  a store that newer WireCat tools have migrated.
- **`YDISK_TOKEN` no longer writes as the wrong account.** With several profiles on the computer, a write refuses the
  variable and names the profiles; reads go on.
- Built on @wirecat/cli-core 3.17.5 and @wirecat/cli-base 3.3.1 (were 3.12.0 and 3.2.5).

## 0.12.5 — 04.12.2026

### Fixed

- **ydisk reads and writes the store the other WireCat tools now use.** cli-core 3.12.0 moves the store to version 89
  (notifications), and a CLI on an older cli-core cannot read a store a newer one has migrated. A sync started from
  WireCat Desktop prints progress lines that Desktop shows. A note now carries its `author`. Built on
  @wirecat/cli-core 3.12.0 and @wirecat/cli-base 3.2.5 (were 3.9.0 and 3.2.4).

## 0.12.4 — 03.12.2026

### Fixed

- **Times show in your computer's zone, with its offset** (`2026-01-15 00:30 +01:00`), in text output and compact
  rows. `--json` keeps the UTC fields and adds a `<field>_local` beside each, plus `meta.timezone`.
- **Built on @wirecat/cli-core 3.9.0 and @wirecat/cli-base 3.2.1** (were 3.8.1 and 3.1.4). The first `--help` screen
  is shorter, and the API skill reference lists each group's commands at its top.
- **The skill's description sends every read and search to `wcat search all`**, even when the question names Yandex
  Disk; `ydisk`'s own search and reads are the fallback when wcat is not installed. The typical flow starts with
  `wcat search all`. In a test, an agent picked a skill by its description and never tried wcat.
- **The agent skill is shorter and starts with `wcat search all`.** `SKILL.md` keeps the typical flow, the
  boundaries and the common mistakes; editing a file in place is in `ydisk skill show editing`, mirrored folders in
  `ydisk skill show mirrors`. Agents search with wcat first and use `ydisk`'s own search when wcat is not installed.
- **`ydisk --help` lists what you can do and where to start** (`ydisk personal session start`).

## 0.12.3 — 01.12.2026

### Fixed

- **A sync and `mirrors conflicts resolve` delete or replace a Disk file only while it is still the file the mirror
  knows.** Before a file goes to the Disk's trash, its `resource_id` is compared with the one the mirror saved at the
  last sync, or with the one this run listed. A different file at that path, even with the same content, is kept and
  reported as a conflict. Before, the delete went by path and md5 alone, and a resolution that deleted the Disk file
  was refused every time. A replace checks the id too, once more after the new content is uploaded. See
  [Where deleted files go](docs/mirrors.md#where-deleted-files-go).
- **Built on @wirecat/cli-core 3.8.1** (was 3.6.3), which passes the saved id to these checks.

## 0.12.2 — 30.11.2026

### Added

- **`ydisk store migrate`.** A search that finds the local store behind this build says to run `ydisk store migrate`,
  and ydisk had no such command.

### Fixed

- **Built on @wirecat/cli-core 3.6.3 and @wirecat/cli-base 3.1.4** (were 3.4.1 and 2.1.1).
- **A search never writes to the local store**, so a store this CLI may not write is searched too. A command that
  writes indexes what it stored when it closes the store.
- **`session end` after `session start --credential-storage file` deletes `credentials.json`** when it held the last
  sign-in. It was left behind as `{}`. A file that still holds another profile's sign-in is kept.
- **The release checks keep passing after 2026-12-11.** cli-base 2.x's audit named shared differences due on
  2026-11-27, which cli-base 3.1.4 has reviewed.
- **A read-only open no longer builds indexes**, so the first search after an upgrade reads the store as it is.

## 0.12.1 — 30.11.2026

### Security

- **Search by meaning no longer lets ONNX Runtime report to Microsoft** (cli-core 3.4.1, was 3.2.0). Microsoft's ONNX
  Runtime runs the meaning models once a WireCat tool's `models download` placed them. Its usage telemetry is on by
  default: on Linux and macOS it kept a device id and an event queue in
  `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` (macOS:
  `~/Library/Application Support/Microsoft/DeveloperTools/.onnxruntime/`) and sent usage events to Microsoft. ydisk
  now turns it off before the runtime loads. A folder written before this release stays until you delete it. Measured
  before and after in
  [cli-testing](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/onnx-telemetry/README.md).

## 0.12.0 — 29.11.2026

### Fixed

- **An AI agent's MCP search of ydisk commands answers shorter.** Built on @wirecat/cli-core 3.2.0 (was 3.0.0).
  `ydisk_tools_search` gives at most 5 matches with the arguments of the first 2, and says a command's availability
  only when it is refused or asks first. A read of files and documents over MCP leaves out empty fields. The command
  line, `--json` and `--full` answer as before.

## 0.11.0 — 28.11.2026

### Added

- **WireCat Desktop reads the MCP port and the sign-in from ydisk itself.** The manifest (`ydisk --wcat-describe`)
  now names the fixed MCP port 8760 and the OAuth token sign-in, with the token passed on stdin. Desktop reads them
  from the tool and keeps its own list only as a fallback. Built on cli-base 1.2.0.

### Fixed

- ydisk's package is smaller: it no longer carries its own copy of cli-core. Built on @wirecat/cli-core 3.0.0 and
  @wirecat/cli-base 2.1.1. Needed for the WireCat store version 79 (memo became wcat).

## 0.10.0 — 27.11.2026

### Changed — may break callers

- **On cli-core 2.0.0.** An agent is `agent:<id>` and a sender bot `bot:<id>` in the JSON output, and the shared
  store moves to version 78 on first open. Upgrade every WireCat CLI and WireCat Desktop the same day: a CLI on
  cli-core 1.x refuses the store after that.

### Fixed

- **A sync and `files read` read a file up to 10 GB, not 50 MB.** A larger PDF or document was kept by name only
  ("file is larger than 50 MB"). The limit is cli-core's shared file budget: `MESSAGING_ATTACHMENT_MAX_MIB` sets
  another one, in MiB ([usage](docs/usage.md)). A file kept by name for its size is read on the next sync. A file
  is read whole into memory, so a large one needs that much free memory.

## 0.9.0 — 26.11.2026

### Added

- **`session start` prints how to get a Yandex OAuth token** before it asks for one at a terminal, and its
  `--help` ends with the same steps.
- **A read is sent again after a retryable failure** (HTTP 5xx, 429, a dropped connection), with the profile's pace
  and at most 60 s of waiting in all, through cli-base's `retrying`. A write is sent again only after a 429, which
  refused it. Any other failure of a write is still `outcome_unknown`.

### Changed — may break callers

- **`session` and `mirrors` are cli-core's own commands now (cli-core 1.3.0).** ydisk mounts `tokenSessionCommand`
  and `fileMirrorsCommand` instead of its own copies, so `commands --json` gives them `origin: "cli-core"`. A token
  kept by an earlier version still signs the profile in: the keyring entry is the same, so nobody signs in again.
  Mirrors keep their `mirrors.json`, state and versions where they were.
- **`session start --json` and `session status --check --json` give the account at the top level.** The `user`
  object is gone: `item.user.id`, `item.user.login` and `item.user.name` are now `item.id`, `item.login` and
  `item.name`, as in the other WireCat CLIs that sign in with a token. `doctor --online` keeps its `user`.
- **`session list` rows have `state`** (`saved`, `missing`, or `unknown` with `signed_in: null` when the keyring
  cannot be read), beside `signed_in` and `token_from`.
- **`mirrors preview` marks a planned path under the source `plan.path`** in a scheduled agent's run, not `path`.
  It also marks the paths of uploads, downloads, merges, renames, conflicts and errors.

## 0.8.0 — 26.11.2026

### Changed — may break callers

- **Built on cli-core 1.0.0 and cli-base 1.0.0.** The generated API files read their types from
  `@wirecat/cli-base/codegen/runtime`. Store version 73 comes with cli-core 1.0: once a 1.0 tool opens the store, a 0.x
  tool refuses it, so upgrade every WireCat CLI together.

### Fixed

- **Over MCP, a Disk path stays a Disk path.** `files` paths and `--folder`, `mirrors add`'s Disk folder, `--ignore`
  and `mirrors versions`' path are marked as not local, so the server no longer makes them absolute against the
  client's folder or checks them as files on this computer. A local file, like `files upload <file>` or
  `files download --output`, is still checked.

## 0.7.1 — 25.11.2026

### Fixed

- **A scan of a page lying on its side is now read.** Local OCR (`read_scans: local`) turns the page first, so its
  text is found by search instead of coming out garbled. Scans read before are read again once, at the next sync.
  Without tesseract's orientation data (`apt install tesseract-ocr-osd`) a scan reads as before, and the sync warns
  with `document.scan-unturned` (cli-core 0.750.0, was 0.742.0, see
  [scans and pictures](docs/usage.md#scans-and-pictures)).
- **In a scheduled agent's run, every text of an `api` answer is marked untrusted**, ids included, not only names and
  paths (cli-core 0.746.0). A marked id an agent copies into its next command still works: the run takes the mark
  off.

## 0.7.0 — 24.11.2026

### Added

- **A sync reads the text of scans and pictures** (cli-core 0.742.0, was 0.739.0). A PDF with no text layer and a
  JPEG, PNG or WebP picture are read by OCR, chosen by the profile's `read_scans`: `local` by default (the
  `tesseract` program on your computer, Russian and English, nothing downloaded), `anthropic` or `openai` (the
  `ai set` model at that provider's own address, with pictures allowed, each page sent to it and paid per page), or
  `off`. At most 20 pages a file and 100 a sync. A scan an older ydisk kept by name is read on the next sync, and a
  sync with no `tesseract` says how to install it ([scans and pictures](docs/usage.md#scans-and-pictures)).
- **More formats are read** (cli-core 0.739.0, was 0.737.0): Word 97–2003 `.doc`, PowerPoint `.pptx`, OpenDocument
  `.odt`, `.ods` and `.odp`, RTF, HTML and EPUB, beside PDF, `.docx`, `.xlsx`, CSV, TSV, plain text and Markdown. A
  file an earlier version kept by name only is read on the next sync ([usage](docs/usage.md#what-the-copy-holds)).
- **A sync lists four Disk folders at once**, so a sync of many folders takes less time. It stays within the 120
  requests a minute ydisk sends to Yandex.
- **`files sheets create` makes several sheets, formulas and bold cells.** `--values` also takes
  `[{"name": "Budget", "header": true, "rows": [...]}]`, and a cell may be `{"formula": "SUM(B2:B3)"}` or
  `{"value": "Total", "bold": true}`. A text that starts with `=` stays text. Rows as before keep working
  ([commands](docs/commands.md)).
- **`files documents create` makes bold and italic text and tables.** `--payload` also takes
  `{"text", "bold", "italic"}`, `{"runs": [...]}` and `{"table": [["Item", "Cost"], ["Rent", "950"]], "header": true}`.
  `[{"text", "style"}]` keeps working ([commands](docs/commands.md)).

### Changed — may break callers

- **A file without a public link is replaced under the Disk's own check.** `files update`, `files sheets update`,
  `files documents update`, `files restore <path> <version>` and a mirror's push of a changed file send the new content
  to a hidden file next to it, move the old file to the Disk's trash at the content that was read (the Disk refuses
  with 409 when the file changed since), and give the hidden file its name. Before, the file was read just before the
  upload, and a change in that moment was overwritten. The file now gets a new `resource_id`, and the Disk's own
  version history of it starts over; the old content is in the Disk's trash, which Yandex's help says takes up space
  for 30 days. Its synced copy moves to the new id, so its tags, the notes about it and its links follow it; when the
  local store cannot be reached the write still happens, with a warning. A file with a public link is still
  overwritten in place after the read, so its link stays ([usage](docs/usage.md#edit-a-file-on-the-disk), [mirrors](docs/mirrors.md#how-a-file-on-the-disk-is-replaced)).

### Fixed

- **A scheduled agent reads other people's Disk names, paths and text marked.** In a run locked read-only with a mark
  (`YDISK_READ_ONLY=1` and `YDISK_UNTRUSTED_MARK`), `files list`, `files show` and `files download` mark each name,
  path and read text, `mirrors preview` each planned path and rename target, and the `api` group's operations the
  names and paths in the raw answer. A shared folder's files are named and written by whoever shares it. cli-core's
  shared commands (`documents`, `search`, `folders list|browse`, `catalog`, `files sheets|documents show`, `mirrors
  conflicts show`) already marked theirs. Outside such a run no answer changes. A marked path is passed back to a
  `files` command without the markers. Not marked yet: `mirrors conflicts list` (cli-core's), and `files serve`,
  which shows the Disk as a folder rather than an answer.
- Requires `@wirecat/cli-core` 0.742.0 and `@wirecat/cli-base` 0.132.0.

## 0.6.0 — 24.11.2026

### Added

- **New Excel and Word files** (cli-core 0.737.0, was 0.724.0). `files sheets create <path> --values <json rows>`
  makes a new `.xlsx`, and `files documents create <path> --payload <json paragraphs>` a new `.docx`. Each writes a new
  file only, refuses a path that is already there (`office.file-exists`), and answers the `sha256` that `update` takes
  next ([usage](docs/usage.md#edit-a-file-on-the-disk)).

### Fixed

- **`mirrors conflicts resolve` runs inside the command's run.** `--timeout` now bounds it, `--record` keeps a run for
  it, and its Disk requests are in that run. Before, it reached the Disk outside any run.
- **Synced and edited files keep their earlier versions for `keep_versions_for_days`.** The mirrors' version stores,
  and the one `files update`, `history` and `restore` use, dropped versions after 30 days, whatever the setting said.
  They now keep them for the profile's `keep_versions_for_days`, one year by default, as
  [configuration](docs/configuration.md#other-settings) says.
- **An Office edit that is refused says why.** A formula cell, a wrong format or a missing sheet now answers its own
  reason, such as `office.formula-cell`, in place of `input.invalid`.
- **The docs say where to revoke the Yandex token.** `session end` removes the token from this computer only, and it
  stays valid at Yandex. [Security](docs/security.md#revoke-the-token-at-yandex), the
  [installation guide](docs/installation.md) and [troubleshooting](docs/troubleshooting.md) now name Yandex ID's
  [Data access](https://id.yandex.ru/personal/data-access) page, where you remove the app to revoke it.
- **`changes --since <time>` and `--until <time>` in help** (cli-core 0.724.0, was 0.722.0, and cli-base 0.130.0, was
  0.128.0). `--until` said `<when>`. The flags take the same values as before. The vocabulary now knows `changes`,
  `--since` and `--event`, so the command lint needs no exceptions for them.
- **`session end` says where to revoke the token.** Its help said the token stays valid at Yandex but not where to
  revoke it. It now names Yandex ID's [Data access](https://id.yandex.ru/personal/data-access) page, where you remove
  the app the token was issued for.

## 0.5.0 — 23.11.2026

### Added

- **Earlier versions of every synced file, and a change log** (cli-core 0.722.0, was 0.711.0; cli-base 0.128.0, was
  0.122.0). Sync keeps a document's text, title and front matter before each change and before it leaves the copy.
  `documents history <document>` lists the versions and `--revision <n>` shows one. `changes --since 1d` lists what
  was added, changed, no longer visible or came back. Both read the copy, so agents get them over MCP too
  ([usage](docs/usage.md#earlier-versions-and-what-changed)).
- **`keep_versions_for_days`, 365 by default**, for a profile or `defaults`. A sync that finishes its pass drops older
  versions and change log rows ([configuration](docs/configuration.md#other-settings)).
- **Edit a file on the Disk where it is.** `files update` replaces a text file's whole text, `files sheets show` and
  `files sheets update` read and write an `.xlsx`'s cells, and `files documents show` and `files documents update`
  read and change a `.docx`'s paragraphs, keeping the rest of the file as it is. Each edit takes the file's `sha256`
  as `--expected-fingerprint` and asks as `files.delete` does. The file is checked just before the write, and what it
  replaced is kept on this computer; a file changed since it was read is a `conflict`, with nothing uploaded.
  `files history` lists what the edits replaced, and `files restore <path> <version>` puts one back. See
  [edit a file on the Disk](docs/usage.md#edit-a-file-on-the-disk) and
  [edit a file with your agent](docs/recipes.md#edit-a-file-with-your-agent).
- **A mirror merges a text file changed on both sides.** A `.md`, `.markdown`, `.txt`, `.csv` or `.tsv` file up to
  1 MB edited here and on the Disk in different places is merged line by line and written to both sides; the answer
  lists it under `merged`. Changes on the same or neighbouring lines stay a conflict. See
  [a file changed on both sides](docs/mirrors.md#a-file-changed-on-both-sides).
- **`mirrors conflicts list|show|resolve`.** See each conflict a sync left, its three versions and the lines that
  conflict, and settle it on both sides at once with `--keep local|disk|both` or the final file (`--file`, for you
  only). A side that changed since is refused with nothing written.
- **`mirrors sync --allow-replacements <count>`** lets one run replace up to that many existing files when the guard
  stops it; `--replace` still allows any number.
- **A whole-Disk sync goes on listing where the last run stopped.** A Disk too big to list in one run is listed over
  several, so each run is the usual length; the stopped answer says to run it again instead of asking for more
  time, and `listed` shows `resumed` and `so_far`. A folder's mirror still lists from the start each run.
- **`files restore`** takes a version from `files history` as well as a path in the trash.
- Requires `@wirecat/cli-core` 0.722.0 and `@wirecat/cli-base` 0.127.0.
- **`files show` and `files list` give each file's `md5` and `sha256`**, so an agent can tell whether a file changed
  since it read it. `files download` gives the `sha256` beside the file's whole text only: a text it cut or read out
  of a PDF, docx or xlsx has `sha256: null`, so it cannot be written back over the file.
- **A cut text says so in the help and the terminal.** `files download` without `--output` still answers at most
  200,000 characters with `truncated: true`; its help, [usage](docs/usage.md) and a terminal warning now say never
  to write a cut text back over the file.

### Fixed

- **A file sync no longer finds keeps its text.** It leaves lists and search, is marked no longer visible, and comes
  back as it was when the Disk shows it again. Before, sync blanked its text as if it were deleted, though the Disk
  cannot tell sync a deletion from a move or a lost share.

## 0.4.0 — 19.11.2026

### Added

- **Mirror the whole Disk.** `mirrors add / ~/YandexDisk` keeps the whole Disk in a folder of its own, read with
  Yandex's flat file list, up to 100,000 files. See [the whole Disk](docs/mirrors.md#the-whole-disk).
- **Leave folders out of a mirror.** `mirrors add --ignore <path>` (repeated, a path or a glob) and
  `mirrors update <id> --ignore <path>…` adds to the list, and `--clear` empties it first. An ignored path is never deleted on either side: ignoring one
  trashes nothing, and one no longer ignored syncs as a new folder. See [leave folders out](docs/mirrors.md#leave-folders-out).
- **A sync checks free space first.** It stops with `mirror.no-space` when its downloads and the versions it keeps
  would leave too little free: a tenth of what it writes, at least 100 MB and at most 1 GB.
- **`ydisk <profile> files serve [path]` shows a Disk folder, or the whole Disk, as a read-only folder on this
  computer.** It serves the folder over WebDAV on 127.0.0.1 behind a random address made for each run, and the
  system's own client mounts it: `gio mount` on Linux, Finder on macOS, `net use` on Windows. Nothing can write,
  rename or delete on the Disk through it. It runs until Ctrl-C, is never offered to agents over MCP, and is refused
  where `files.download` is denied ([mount](docs/mount.md)).

### Changed — may break callers

- **Many changes at once always wait for your approval.** A sync stops before more than 10 deletions or more than 50
  replacements of existing files, however big the mirror (40 deletions out of 1,000 files used to pass). The error
  names the counts and the exact command; `--replace` joins `--allow-deletions`, both for you only, never
  for an agent over MCP, and both need the mirror's id when you have more than one. A stopped mirror no longer holds
  up the others, and `mirrors watch` reports the stop at every cycle that syncs the mirror. See
  [many changes at once](docs/mirrors.md#many-changes-at-once).
- **A deletion on a busy Disk is still proven.** A file missing from the listing is deleted here only once the Disk,
  asked for it by its path after the listing, has nothing there. The listing is no longer read up to three times
  while the Disk changes, so a phone uploading photos no longer blocks every deletion.
- **The home folder is never mirrored**, even when the CLI's own folders are moved out of it.
- Requires `@wirecat/cli-core` 0.711.0.

### Fixed

- `mirrors add` refuses a drive root on Windows, such as `D:\`, even on a drive that holds no home folder.
- `mirrors sync` no longer fails after 30 seconds on a big Disk. It may run 15 minutes in a terminal and 45 seconds
  for an agent, stops before that on its own, keeps what it did and answers partial: each mirror says how many Disk
  files it listed and whether the listing was complete, and `next` names the run that goes on. A listing cut short
  deletes nothing: the Disk files it did not reach are counted in `unlisted`.
- `mirrors preview` may list for 5 minutes in a terminal and 45 seconds for an agent, and fails with `timeout` and
  the cut plan when the listing does not fit.
- A page of the whole-Disk listing may take 2 minutes instead of 30 seconds.

## 0.3.0 — 19.11.2026

### Added

- **Mirrors: a local folder and a Disk folder kept the same, both ways.** `mirrors add <disk folder> <local folder>`,
  then `mirrors sync`, or `mirrors watch` to keep syncing. A change on one side is copied to the other; a file
  changed on both sides is reported and settled with `--keep local|disk|both`. A deletion goes to the other side's
  trash, the Disk's or `.wirecat-trash/` in the folder, and only when the sync can prove it: a file missing from an
  incomplete listing, or from a folder that was replaced, is never deleted. `mirrors preview` shows the plan, and a run that
  would delete many files waits for `--allow-deletions`. See [mirrors](docs/mirrors.md).
- `mirrors versions list|restore`: the version a sync replaced or deleted, on your computer or on the Disk, is kept for
  30 days and can be put back.

### Fixed

- `folders list` names each chosen folder and gives its Disk path, not only its id.
- `api public-settings-update` no longer reports a write it could not confirm when the Disk answers with no body.
- The token steps suggest an app name like `My laptop`.

## 0.2.0 — 18.11.2026

### Added

- `ydisk store info` shows the shared store's file, size, format and row counts, so WireCat Desktop can say whether
  Yandex Disk reads it.
- `ydisk <profile> account remove --keep-data|--delete-data` signs the profile out and forgets it on this computer. It
  keeps or deletes the chosen folders and the synced files.
- `folders browse` gives each folder a `kind` and a `has_children`. Yandex gives no child count, so it looks inside each
  folder, one request each, when the level has 20 folders or fewer; with more, `has_children` is `null`.

### Fixed

- Published from GitHub Actions with npm provenance, so WireCat Desktop installs it: Desktop refuses a built-in tool's
  release that its own repository's workflow did not build, and 0.1.0 was published from a computer.
- **The guides cover what the tool does, step by step.** New pages: [find a document](docs/search.md) (words,
  word forms, meaning, file names), [connect your agent](docs/mcp.md) (the skill, `mcp add`, `mcp config`, browser
  apps and what an agent may change), [recipes](docs/recipes.md) and [compared with other tools](docs/compare.md).
  [Install and sign in](docs/installation.md) walks through getting the Yandex token with Yandex's own labels,
  [troubleshooting](docs/troubleshooting.md) is by symptom with the exit codes, and [security](docs/security.md)
  says what stays on your computer and how to remove it. The token steps now name the app type "For API access or
  debugging", as Yandex's pages do.
- The help and the error of `--cursor` in `folders browse` and `files list` name `page.next_cursor`, the key the answer
  has, not `page.next`.

## 0.1.0 — 17.11.2026

### Added

- Started from `@wirecat/cli-template` 0.25.0.
- **Sign in with a Yandex OAuth token** pasted once: `session start` reads it hidden or from stdin, checks it with
  `GET /v1/disk` and keeps it in the system keyring; `session status --check` and `doctor --online` say whose it is.
- **Chosen Disk folders as searchable text**: `folders add <path>`, `sync`, `status`, `documents list|show|export`,
  `search`, `catalog`, tags, notes and memories, cli-core's shared documents commands. Each sync walks the chosen
  folders again (the Disk API has no change feed) and reads only files whose MD5 changed; a moved file keeps its id,
  tags and notes. Text from PDF, docx, xlsx, CSV, TSV, text and Markdown. Times are kept and answered in UTC.
- **The files live**: `files list|show|download|upload|copy|move|create|delete|restore|publish|unpublish`, by Disk
  path. `files delete` moves to the trash. `--replace` and `files delete` ask as `files.delete` does, `files publish`
  as `files.share` does, and `--dry-run` shows each key the write checks. `files publish` answers the public link, or
  leaves `public_url` out when it cannot read it back. Downloads and uploads go to the address Yandex gives, without
  the token.
- **`api`**: one command per operation of Yandex's Swagger 1.2 description, 20 in all. The three that answer a
  download or upload link are left out, and a resource's `file`, `preview` and `sizes` links are taken out of every
  answer. `--all` pages where the API pages. A permanent delete, `overwrite=true` and a public link ask by
  `files.delete` and `files.share`. An operation that does what a `files` command does also checks that command's
  key: `files.move: deny` stops `api resources-move` too, in the run and in `--dry-run`.
