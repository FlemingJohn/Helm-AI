import type { MetaChipRowProps } from "../../interfaces/metaChip";
import { MetaChip } from "./MetaChip";
import "../../styles/MetaChip.css";

export const MetaChipRow = ({ label, items }: MetaChipRowProps) => (
  <ul className="meta-chip-row" aria-label={label}>
    {items.map((item) => (
      <MetaChip key={`${item.iconName}-${item.label}`} item={item} />
    ))}
  </ul>
);
