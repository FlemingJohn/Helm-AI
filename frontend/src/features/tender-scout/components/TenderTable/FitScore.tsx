import type { FitScoreProps } from "../../interfaces/tenderScout";

const getFitTone = (score: number): string => {
  if (score >= 75) {
    return "fit-score-strong";
  }
  if (score >= 55) {
    return "fit-score-fair";
  }
  return "fit-score-weak";
};

export const FitScore = ({ score }: FitScoreProps) => (
  <span className={`fit-score ${getFitTone(score)}`}>
    <meter className="fit-score-meter" min={0} max={100} value={score} />
    <span className="fit-score-value">{score}</span>
  </span>
);
