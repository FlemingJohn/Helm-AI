import type { KeyHintsProps } from "../../interfaces/keyHints";
import { KeyCap } from "./KeyCap";
import "../../styles/KeyHints.css";

export const KeyHints = ({ hints }: KeyHintsProps) => (
  <span className="key-hints">
    {hints.map((hint) => (
      <span key={hint.id} className="key-hint">
        {hint.keys.map((key) => (
          <KeyCap key={key} label={key} />
        ))}
        {hint.label}
      </span>
    ))}
  </span>
);
