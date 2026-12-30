import type { MetaChipProps } from "../../interfaces/metaChip";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/MetaChip.css";

export const MetaChip = ({ item }: MetaChipProps) => (
  <li className="meta-chip">
    <StudioIcon name={item.iconName} size={12} />
    {item.label}
  </li>
);
