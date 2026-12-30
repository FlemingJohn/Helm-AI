import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { PlatformMetricRingProps } from "../../interfaces/platform";

const ringRadius = 13;
const ringCircumference = 2 * Math.PI * ringRadius;

export const PlatformMetricRing = ({ metric }: PlatformMetricRingProps) => {
  const filledLength = (metric.ringPercent / 100) * ringCircumference;

  return (
    <div className="platform-metric">
      {metric.iconName ? (
        <span className="platform-metric-shield">
          <StudioIcon name={metric.iconName} size={16} />
        </span>
      ) : (
        <svg className="platform-metric-ring" width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r={ringRadius} className="platform-metric-ring-track" />
          <circle
            cx="16"
            cy="16"
            r={ringRadius}
            className="platform-metric-ring-fill"
            strokeDasharray={`${filledLength} ${ringCircumference}`}
          />
        </svg>
      )}
      <span className="platform-metric-copy">
        <span className="platform-metric-label">{metric.label}</span>
        <span className="platform-metric-value">{metric.value}</span>
      </span>
    </div>
  );
};
