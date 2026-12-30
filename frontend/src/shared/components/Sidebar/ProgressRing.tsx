import type { ProgressRingProps } from "../../interfaces/appShell";

const ringRadius = 6;
const ringCircumference = 2 * Math.PI * ringRadius;

export const ProgressRing = ({ completed, total }: ProgressRingProps) => {
  const completedShare = total === 0 ? 0 : completed / total;
  const filledLength = ringCircumference * completedShare;

  return (
    <svg className="progress-ring" width="16" height="16" viewBox="0 0 16 16" aria-label={`${completed} of ${total} steps done`}>
      <circle className="progress-ring-track" cx="8" cy="8" r={ringRadius} />
      <circle
        className="progress-ring-fill"
        cx="8"
        cy="8"
        r={ringRadius}
        strokeDasharray={`${filledLength} ${ringCircumference}`}
        transform="rotate(-90 8 8)"
      />
    </svg>
  );
};
