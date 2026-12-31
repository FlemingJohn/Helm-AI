import type { PageToolbarProps } from "../../interfaces/layout";
import { MetaLine } from "../MetaLine/MetaLine";
import "../../styles/PageToolbar.css";

export const PageToolbar = ({ note, leading, children }: PageToolbarProps) => (
  <div className="page-toolbar">
    <div className="page-toolbar-start">
      {leading}
      {note ? <MetaLine iconName="info">{note}</MetaLine> : null}
    </div>
    {children ? <div className="page-toolbar-end">{children}</div> : null}
  </div>
);
