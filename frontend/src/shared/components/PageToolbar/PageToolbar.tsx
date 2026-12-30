import type { PageToolbarProps } from "../../interfaces/layout";
import "../../styles/PageToolbar.css";

export const PageToolbar = ({ note, leading, children }: PageToolbarProps) => (
  <div className="page-toolbar">
    <div className="page-toolbar-start">
      {leading}
      {note ? <p className="page-toolbar-note">{note}</p> : null}
    </div>
    {children ? <div className="page-toolbar-end">{children}</div> : null}
  </div>
);
