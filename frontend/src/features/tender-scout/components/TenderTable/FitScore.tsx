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

const getFitLabel = (score: number): string => {
  if (score >= 75) {
    return "Strong fit";
  }
  if (score >= 55) {
    return "Possible fit";
  }
  return "Weak fit";
};

export const FitScore = ({ score, size = "small" }: FitScoreProps) => {
  const tone = getFitTone(score);

  if (size === "large") {
    return (
      <div className={`fit-score-large fit-score-${tone}`}>
        <span className="fit-score-large-value">{score}</span>
        <span className="fit-score-large-text">
          <span>{getFitLabel(score)}</span>
          <ProgressBar label="Fit score" value={score} max={100} tone={tone} width="full" />
        </span>
      </div>
    );
  }

  return (
    <span className="fit-score">
      <ProgressBar label="Fit score" value={score} max={100} tone={tone} width="short" />
      <span className={`fit-score-value fit-score-${tone}`}>{score}</span>
    </span>
  );
};
