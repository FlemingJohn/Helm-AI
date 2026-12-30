import type { StatRingProps } from "../../interfaces/statCard";
import "../../styles/StatChart.css";

const ringSize = 48;
const ringRadius = 20;
const ringLength = 2 * Math.PI * ringRadius;

export const StatRing = ({ label, percent }: StatRingProps) => {
  const filledLength = (Math.min(Math.max(percent, 0), 100) / 100) * ringLength;

  return (
    <svg className="stat-ring" width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`} role="img" aria-label={label}>
      <circle className="stat-ring-track" cx={ringSize / 2} cy={ringSize / 2} r={ringRadius} />
      <circle
        className="stat-ring-fill"
        cx={ringSize / 2}
        cy={ringSize / 2}
        r={ringRadius}
        strokeDasharray={`${filledLength} ${ringLength}`}
        transform={`rotate(-90 ${ringSize / 2} ${ringSize / 2})`}
      />
    </svg>
  );
};
