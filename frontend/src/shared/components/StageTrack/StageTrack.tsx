import type { StageTrackProps } from "../../interfaces/stageTrack";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/StageTrack.css";

const getStageState = (stageIndex: number, currentStageIndex: number): string => {
  if (stageIndex < currentStageIndex) {
    return "done";
  }
  if (stageIndex === currentStageIndex) {
    return "current";
  }
  return "upcoming";
};

export const StageTrack = ({ label, stages, currentStageIndex }: StageTrackProps) => (
  <ol className="stage-track" aria-label={label}>
    {stages.map((stage, stageIndex) => {
      const stageState = getStageState(stageIndex, currentStageIndex);
      return (
        <li key={stage} className={`stage-track-item stage-track-item-${stageState}`}>
          <span className="stage-track-dot">{stageState === "done" ? <StudioIcon name="check" size={10} /> : null}</span>
          <span className="stage-track-label">{stage}</span>
        </li>
      );
    })}
  </ol>
);
