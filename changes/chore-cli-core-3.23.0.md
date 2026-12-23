### Fixed

- **A sync stops at the first refusal of the sign-in or the pace** (cli-core 3.23.0). After a 401 or a 429 it asked for
  every document left and listed the same refusal for each. It now names it once, in `errors` and `stopped`, and the next
  sync goes on with the documents left.
- **A service that is down is no longer reported as a locked keyring** (cli-base 3.9.0). The error's reason is
  `provider.unavailable`; since the last version it was `credentials.unreachable`.
- **A connection that breaks while an answer is read is `network_error` or `timeout`**, not an internal error.
- Built on @wirecat/cli-core 3.23.0 and @wirecat/cli-base 3.9.0 (were 3.22.0 and 3.8.0).
