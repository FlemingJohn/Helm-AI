import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { PlatformWindowProps } from "../../interfaces/platform";

export const PlatformGraph = ({ platformWindow }: PlatformWindowProps) => (
  <div className="platform-graph">
    <svg className="platform-graph-lines" viewBox="0 0 380 300" preserveAspectRatio="none" aria-hidden="true">
      <line x1="190" y1="150" x2="190" y2="40" />
      <line x1="190" y1="150" x2="62" y2="92" />
      <line x1="190" y1="150" x2="318" y2="92" />
      <line x1="190" y1="150" x2="62" y2="208" />
      <line x1="190" y1="150" x2="318" y2="208" />
      <line x1="190" y1="150" x2="190" y2="260" />
    </svg>
    {platformWindow.graphIconNames?.map((iconName, iconIndex) => (
      <span key={iconName} className={`platform-graph-node platform-graph-node-${iconIndex}`}>
        <StudioIcon name={iconName} size={15} />
      </span>
    ))}
    <span className="platform-graph-centre">
      <StudioIcon name="book" size={18} />
      <span className="platform-graph-centre-title">{platformWindow.graphCentreTitle}</span>
      <span className="platform-graph-centre-detail">{platformWindow.graphCentreDetail}</span>
    </span>
  </div>
);
