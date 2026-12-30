import type { TagProps } from "../../interfaces/tag";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/Tag.css";

export const Tag = ({ label, iconName, tone = "outline" }: TagProps) => (
  <span className={`tag tag-${tone}`} title={label}>
    {iconName ? <StudioIcon name={iconName} size={12} /> : null}
    {label}
  </span>
);
