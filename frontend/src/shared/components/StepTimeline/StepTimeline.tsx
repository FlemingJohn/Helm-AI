import type { StepTimelineProps } from "../../interfaces/stepTimeline";
import { IconTile } from "../IconTile/IconTile";
import "../../styles/StepTimeline.css";

export const StepTimeline = ({ label, items }: StepTimelineProps) => (
  <ol className="step-timeline" aria-label={label}>
    {items.map((item) => (
      <li key={item.id} className={`step-timeline-item step-timeline-item-${item.state}`}>
        <span className="step-timeline-marker">
          <IconTile iconName={item.iconName} tone={item.state === "upcoming" ? "neutral" : item.iconTone} size="small" isTinted={item.state !== "upcoming"} />
        </span>
        <div className="step-timeline-body">
          <div className="step-timeline-header">
            <div>
              <p className="step-timeline-title">{item.title}</p>
              {item.meta ? <p className="step-timeline-meta">{item.meta}</p> : null}
            </div>
            {item.trailing}
          </div>
          {item.body}
        </div>
      </li>
    ))}
  </ol>
);
