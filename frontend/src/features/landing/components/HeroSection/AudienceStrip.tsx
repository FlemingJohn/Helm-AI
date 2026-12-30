import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { audienceSegments } from "../../content/heroContent";

export const AudienceStrip = () => (
  <div className="audience-strip">
    <p className="audience-strip-label">Built for marine engineering teams at</p>
    <div className="audience-strip-row">
      {audienceSegments.map((segment) => (
        <span key={segment.label} className="audience-strip-item">
          <StudioIcon name={segment.iconName} size={22} />
          {segment.label}
        </span>
      ))}
    </div>
  </div>
);
