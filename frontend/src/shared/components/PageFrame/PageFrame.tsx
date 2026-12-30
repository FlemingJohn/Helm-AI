import type { PageFrameProps } from "../../interfaces/pageFrame";
import { BackLink } from "../BackLink/BackLink";
import "../../styles/PageFrame.css";

export const PageFrame = ({ title, description, backLink, actions, children, bodyClassName }: PageFrameProps) => {
  const bodyClassNames = ["page-frame-body", bodyClassName].filter(Boolean).join(" ");

  return (
    <section className="page-frame">
      {title ? (
        <header className="page-frame-header">
          <div className="page-frame-heading">
            {backLink ? <BackLink label={backLink.label} to={backLink.to} /> : null}
            <h1 className="page-frame-title">{title}</h1>
            {description ? <p className="page-frame-description">{description}</p> : null}
          </div>
          {actions ? <div className="page-frame-actions">{actions}</div> : null}
        </header>
      ) : null}
      <div className={bodyClassNames}>{children}</div>
    </section>
  );
};
