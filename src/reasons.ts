import { defineReasons } from "@wirecat/cli-base/standards"

/** ydisk's own reasons; the shared ones (`session.missing`, `mirror.*`, `upload.*`) are cli-core's and cli-base's. */
export const REASONS = defineReasons([
  {
    reason: "mirror.remote-replaced",
    code: "conflict",
    message: "the file at the path is not the one the last sync saw",
    details: [],
  },
])
