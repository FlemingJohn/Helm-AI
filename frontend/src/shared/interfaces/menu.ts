import type { ReactNode } from "react";
import type { StudioIconName } from "./icon";
import type { IconTileTone } from "./iconTile";

export interface MenuOptionProps {
  label: string;
  description?: string;
  iconName?: StudioIconName;
  iconTone?: "plain" | "tile";
  iconTileTone?: IconTileTone;
  trailing?: ReactNode;
  isSelected?: boolean;
  to?: string;
  onSelect?: () => void;
}

export interface MenuSectionProps {
  title?: string;
  children: ReactNode;
}

export interface DropdownOption {
  value: string;
  label: string;
  description?: string;
}

export interface DropdownProps {
  menuTitle: string;
  iconName: StudioIconName;
  buttonLabel: ReactNode;
  options: DropdownOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
  alignment: "start" | "end";
}
