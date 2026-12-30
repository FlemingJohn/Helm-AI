import type { StudioIconName } from "./icon";

export interface MetaItem {
  iconName: StudioIconName;
  label: string;
}

export interface MetaChipProps {
  item: MetaItem;
}

export interface MetaChipRowProps {
  label: string;
  items: MetaItem[];
}
