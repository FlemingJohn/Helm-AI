import type { PageFrameProps } from "../../interfaces/pageFrame";
import "../../styles/PageFrame.css";

export const PageFrame = ({ title, actions, children, bodyClassName }: PageFrameProps) => {
  const bodyClassNames = ["page-frame-body", bodyClassName].filter(Boolean).join(" ");

  return (
    <section className="page-frame">
      {title ? (
        <header className="page-frame-header">
          <h1 className="page-frame-title">{title}</h1>
          {actions ? <div className="page-frame-actions">{actions}</div> : null}
        </header>
      ) : null}
      <div className={bodyClassNames}>{children}</div>
    </section>
  );
};
