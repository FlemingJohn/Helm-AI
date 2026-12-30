import type { DisclosureProps } from "../../interfaces/disclosure";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/Disclosure.css";

export const Disclosure = ({ summary, isOpenByDefault = false, children }: DisclosureProps) => (
  <details className="disclosure" open={isOpenByDefault}>
    <summary className="disclosure-summary">
      <span className="disclosure-chevron">
        <StudioIcon name="chevron-right" size={14} />
      </span>
      {summary}
    </summary>
    <div className="disclosure-content">{children}</div>
  </details>
);
