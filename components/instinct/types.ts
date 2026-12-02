export type InstinctModalKind =
  | null
  | { type: "get-started"; context?: string }
  | { type: "login" }
  | { type: "contact" }
  | { type: "legal"; doc: "privacy" | "terms" }
