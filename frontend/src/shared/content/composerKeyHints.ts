import type { KeyHint } from "../interfaces/keyHints";

export const composerKeyHints: KeyHint[] = [
  { id: "send", keys: ["⏎"], label: "Send" },
  { id: "new-line", keys: ["⇧", "⏎"], label: "New line" },
  { id: "context", keys: ["@"], label: "Add context" },
];
