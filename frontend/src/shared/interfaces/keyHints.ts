export interface KeyHint {
  id: string;
  keys: string[];
  label: string;
}

export interface KeyHintsProps {
  hints: KeyHint[];
}

export interface KeyCapProps {
  label: string;
}
