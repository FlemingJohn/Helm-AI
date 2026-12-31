import type { KeyCapProps } from "../../interfaces/keyHints";

export const KeyCap = ({ label }: KeyCapProps) => <kbd className="key-cap">{label}</kbd>;
