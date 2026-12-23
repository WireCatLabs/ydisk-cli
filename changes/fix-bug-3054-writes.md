### Fixed

- **Replacing a file never leaves its path empty because a status request failed.** When the Disk took the move of the old
  file to the trash but did not answer how it went, `files update` and `mirrors sync` put the new content in the trash
  too. They now look at the path and finish the replace, or say where the new content is.
- **Tags and notes stay on a file when the read after its replace fails.** They stayed under the file's old id, and the
  file looked untagged after the next sync.
- **A write whose answer breaks off is `outcome_unknown`**, not `network_error`: the Disk had already done it, so check
  before you repeat it.
- **A mirror conflict over a replaced file carries its own reason, `mirror.remote-replaced`.** `commands info` did not list
  it, so the error carried only the general reason of its code.
