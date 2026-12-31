import type { MetaLineProps } from "../../interfaces/metaLine";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/MetaLine.css";

export const MetaLine = ({ iconName, children, tone = "muted" }: MetaLineProps) => (
  <span className={`meta-line meta-line-${tone}`}>
    <StudioIcon name={iconName} size={13} />
    <span>{children}</span>
  </span>
);
