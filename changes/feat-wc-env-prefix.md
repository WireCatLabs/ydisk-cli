### Changed — may break callers

- **Rename `YDISK_*` to `WCYDISK_*`.** From this release ydisk reads only the `WCYDISK_` names (`WCYDISK_PROFILE`,
  `WCYDISK_READ_ONLY`, `WCYDISK_TOKEN`, `WCYDISK_CONFIG_DIR`, `WCYDISK_STATE_DIR`, `WCYDISK_CACHE_DIR`,
  `WCYDISK_NO_UPDATE_CHECK`); the old `YDISK_*` names do nothing. Rename them in your shell profile, scripts, cron jobs
  and systemd units. Restart a running `mcp serve` or `mcp server start`.
