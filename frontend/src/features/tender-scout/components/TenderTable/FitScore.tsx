import { ProgressBar } from "../../../../shared/components/ProgressBar/ProgressBar";
import type { ProgressBarTone } from "../../../../shared/interfaces/progressBar";
import type { FitScoreProps } from "../../interfaces/tenderScout";

const getFitTone = (score: number): ProgressBarTone => {
  if (score >= 75) {
    return "positive";
  }
  if (score >= 55) {
    return "warning";
  }
  return "muted";
};

export const FitScore = ({ score }: FitScoreProps) => (
  <span className="fit-score">
    <ProgressBar label="Fit score" value={score} max={100} tone={getFitTone(score)} width="short" />
    <span className="fit-score-value">{score}</span>
  </span>
);
