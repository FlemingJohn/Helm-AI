import type { ReactNode } from "react";
import type { StudioIconName } from "./icon";
import type { IconTileTone } from "./iconTile";

export interface PageToolbarProps {
  note?: string;
  leading?: ReactNode;
  children?: ReactNode;
}

export type CardGridLayout = "two-columns" | "three-columns" | "four-columns" | "auto-narrow" | "auto-wide";

export interface CardGridProps {
  layout: CardGridLayout;
  children: ReactNode;
}

export interface TileCardProps {
  iconName: StudioIconName;
  title: string;
  subtitle?: string;
  description?: string;
  topEnd?: ReactNode;
  footerStart?: ReactNode;
  footerEnd?: ReactNode;
  to?: string;
  children?: ReactNode;
}

export interface SectionHeadingProps {
  title: string;
  iconName?: StudioIconName;
  iconTone?: IconTileTone;
  description?: string;
  action?: ReactNode;
  size?: "small" | "medium" | "large";
}

export interface SidePanelProps {
  label: string;
  eyebrow?: string;
  eyebrowIconName?: StudioIconName;
  onClose?: () => void;
  placement?: "inline" | "floating";
  children: ReactNode;
}

export interface DetailItem {
  term: string;
  value: ReactNode;
}

export type DetailListLayout = "compact" | "spaced" | "boxed" | "table";

export interface DetailListProps {
  items: DetailItem[];
  layout: DetailListLayout;
}

export interface SettingRowProps {
  title: string;
  description?: string;
  control: ReactNode;
}

export interface SettingGroupProps {
  children: ReactNode;
}

export interface RadioMarkProps {
  isSelected: boolean;
}
