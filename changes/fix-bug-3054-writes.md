### Changed — may break callers

- **`session end` fails when the keyring is locked** (cli-core 3.23.0), with `provider_unavailable` and reason
  `credentials.unreachable` (exit 12). It answered that nothing was signed in, with exit 0, and the sign-in was there
  again after the unlock. Watch for: a script that signs out must unlock the keyring first and run it again.
- **A write whose answer breaks off is `outcome_unknown`**, not `network_error`: the Disk had already done it. Watch for:
  a script that repeats a write after `network_error` must look at the Disk first after `outcome_unknown`.
- **A mirror conflict over a replaced file carries the reason `mirror.remote-replaced`.** It carried the general reason
  of its code. Watch for: a script that matched the general reason must match this one.

### Fixed

- **Replacing a file never leaves its path empty because a status request failed.** When the Disk took the move of the old
  file to the trash but did not answer how it went, `files update` and `mirrors sync` put the new content in the trash
  too. They now look at the path and finish the replace, or say where the new content is.
- **Tags and notes stay on a file when the read after its replace fails.** They stayed under the file's old id, and the
  file looked untagged after the next sync.
