import type { SectionHeadingProps } from "../../interfaces/layout";
import "../../styles/SectionHeading.css";

export const SectionHeading = ({ title, description, action, size = "medium" }: SectionHeadingProps) => (
  <header className={`section-heading section-heading-${size}`}>
    <div>
      <h2 className="section-heading-title">{title}</h2>
      {description ? <p className="section-heading-description">{description}</p> : null}
    </div>
    {action}
  </header>
);
