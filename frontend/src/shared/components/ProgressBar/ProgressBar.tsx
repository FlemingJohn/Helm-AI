import type { ProgressBarProps } from "../../interfaces/progressBar";
import "../../styles/ProgressBar.css";

export const ProgressBar = ({ label, value, max, tone = "neutral", width = "full" }: ProgressBarProps) => (
  <progress className={`progress-bar progress-bar-${tone} progress-bar-${width}`} aria-label={label} value={value} max={max} />
);
