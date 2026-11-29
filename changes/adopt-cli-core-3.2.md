### Changed — may break callers

- **An AI agent's MCP search of ydisk commands answers shorter.** Built on @wirecat/cli-core 3.2.0 (was 3.0.0).
  `ydisk_tools_search` gives at most 5 matches with the arguments of the first 2, and says a command's availability
  only when it is refused or asks first. A read of files and documents over MCP leaves out empty fields. The command
  line, `--json` and `--full` answer as before.
