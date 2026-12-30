export type ProgressBarTone = "neutral" | "positive" | "warning" | "muted";

export type ProgressBarWidth = "short" | "medium" | "full";

export interface ProgressBarProps {
  label: string;
  value: number;
  max: number;
  tone?: ProgressBarTone;
  width?: ProgressBarWidth;
}
