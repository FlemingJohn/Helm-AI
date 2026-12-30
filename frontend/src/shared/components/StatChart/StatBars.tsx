import type { StatBarsProps } from "../../interfaces/statCard";
import "../../styles/StatChart.css";

const chartHeight = 44;
const barWidth = 7;
const barGap = 4;
const smallestBarHeight = 4;

export const StatBars = ({ label, values }: StatBarsProps) => {
  const tallestValue = Math.max(...values, 1);
  const chartWidth = values.length * (barWidth + barGap) - barGap;

  return (
    <svg className="stat-bars" width={chartWidth} height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`} role="img" aria-label={label}>
      {values.map((value, index) => {
        const barHeight = Math.max(smallestBarHeight, (value / tallestValue) * chartHeight);
        const isLatest = index === values.length - 1;
        return (
          <rect
            key={index}
            className={isLatest ? "stat-bars-bar stat-bars-bar-latest" : "stat-bars-bar"}
            x={index * (barWidth + barGap)}
            y={chartHeight - barHeight}
            width={barWidth}
            height={barHeight}
            rx={2}
          />
        );
      })}
    </svg>
  );
};
