import type { PageFrameProps } from "../../interfaces/pageFrame";
import { PageHeader } from "../PageHeader/PageHeader";
import "../../styles/PageFrame.css";

export const PageFrame = ({ title, iconName, description, metaItems, backLink, actions, children, bodyClassName }: PageFrameProps) => {
  const bodyClassNames = ["page-frame-body", bodyClassName].filter(Boolean).join(" ");

  return (
    <section className="page-frame">
      {title ? <PageHeader title={title} iconName={iconName} description={description} metaItems={metaItems} backLink={backLink} actions={actions} /> : null}
      <div className={bodyClassNames}>{children}</div>
    </section>
  );
};
