export type StatFieldTone = "default" | "negative";

export interface StatFieldProps {
  label: string;
  value: string;
  isMono?: boolean;
  tone?: StatFieldTone;
}
