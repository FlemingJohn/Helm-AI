import type { SectionHeadingProps } from "../../interfaces/layout";
import { IconTile } from "../IconTile/IconTile";
import "../../styles/SectionHeading.css";

export const SectionHeading = ({ title, iconName, iconTone = "neutral", description, action, size = "medium" }: SectionHeadingProps) => (
  <header className={`section-heading section-heading-${size}`}>
    <div className="section-heading-text">
      {iconName ? <IconTile iconName={iconName} tone={iconTone} size="small" isTinted={iconTone !== "neutral"} /> : null}
      <div>
        <h2 className="section-heading-title">{title}</h2>
        {description ? <p className="section-heading-description">{description}</p> : null}
      </div>
    </div>
    {action}
  </header>
);
