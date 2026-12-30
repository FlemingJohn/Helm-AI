import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { PlatformWindowProps } from "../../interfaces/platform";
import { PlatformGraph } from "./PlatformGraph";
import { PlatformMetricRing } from "./PlatformMetricRing";

export const PlatformWindowView = ({ platformWindow }: PlatformWindowProps) => (
  <div className="platform-window">
    <div className="platform-window-bar">
      <span className="platform-window-dot platform-window-dot-red" />
      <span className="platform-window-dot platform-window-dot-amber" />
      <span className="platform-window-dot platform-window-dot-green" />
      <span className="platform-window-title">{platformWindow.title}</span>
      <span className="platform-window-subtitle">{platformWindow.subtitle}</span>
      <span className="platform-window-status">
        <span className="platform-window-status-dot" />
        {platformWindow.statusLabel}
      </span>
    </div>

    {platformWindow.variant === "graph" ? (
      <PlatformGraph platformWindow={platformWindow} />
    ) : (
      <div className="platform-window-body">
        {platformWindow.metrics.length > 0 ? (
          <div className="platform-window-metrics">
            {platformWindow.metrics.map((metric) => (
              <PlatformMetricRing key={metric.label} metric={metric} />
            ))}
          </div>
        ) : null}

        {platformWindow.rows.map((row, rowIndex) => (
          <div key={row.label} className={`platform-window-row platform-row-step-${rowIndex}`}>
            <span className="platform-window-row-icon">
              <StudioIcon name={row.iconName} size={13} />
            </span>
            <span className="platform-window-row-label">{row.label}</span>
            <span className="platform-window-row-detail">{row.detail}</span>
            <span className="platform-window-row-check">
              <StudioIcon name="check" size={11} />
            </span>
          </div>
        ))}

        {platformWindow.pendingRow ? (
          <div className={`platform-window-row platform-window-row-pending platform-row-step-${platformWindow.rows.length}`}>
            <span className="platform-window-row-icon">
              <StudioIcon name={platformWindow.pendingRow.iconName} size={13} />
            </span>
            <span className="platform-window-row-label">{platformWindow.pendingRow.label}</span>
            <span className="platform-window-row-detail">{platformWindow.pendingRow.detail}</span>
          </div>
        ) : null}
      </div>
    )}

    {platformWindow.elapsedLabel ? (
      <div className="platform-window-footer">
        <span className="platform-window-footer-item">
          <StudioIcon name="clock" size={13} />
          Elapsed <span className="platform-window-footer-value">{platformWindow.elapsedLabel}</span>
        </span>
        <span className="platform-window-footer-item">
          Cost <span className="platform-window-footer-value">{platformWindow.costLabel}</span>
        </span>
      </div>
    ) : null}
  </div>
);
