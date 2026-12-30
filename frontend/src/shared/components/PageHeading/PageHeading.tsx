import type { PageHeadingProps } from "../../interfaces/pageHeading";
import "../../styles/PageHeading.css";

export const PageHeading = ({ eyebrow, title, description, action }: PageHeadingProps) => (
  <header className="page-heading">
    <div>
      <p className="text-eyebrow">{eyebrow}</p>
      <h1 className="page-heading-title">
        {title}
        <span className="text-signal-stop">.</span>
      </h1>
      <p className="page-heading-description">{description}</p>
    </div>
    {action ? <div className="page-heading-action">{action}</div> : null}
  </header>
);
