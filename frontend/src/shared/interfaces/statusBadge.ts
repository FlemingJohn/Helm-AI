export type StatusTone = "neutral" | "positive" | "warning" | "negative" | "signal";

export interface StatusBadgeProps {
  label: string;
  tone: StatusTone;
}
