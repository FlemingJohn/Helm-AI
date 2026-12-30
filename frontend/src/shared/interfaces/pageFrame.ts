import type { ReactNode } from "react";
import type { StudioIconName } from "./icon";
import type { MetaItem } from "./metaChip";

export interface PageBackLink {
  label: string;
  to: string;
}

export interface PageHeaderProps {
  title: string;
  iconName?: StudioIconName;
  description?: string;
  metaItems?: MetaItem[];
  backLink?: PageBackLink;
  actions?: ReactNode;
}

export interface PageFrameProps {
  title?: string;
  iconName?: StudioIconName;
  description?: string;
  metaItems?: MetaItem[];
  backLink?: PageBackLink;
  actions?: ReactNode;
  children: ReactNode;
  bodyClassName?: string;
}

export interface EmptyStateProps {
  iconName: StudioIconName;
  title: string;
  description: string;
  action?: ReactNode;
}

export interface SearchFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export interface FilterChipOption<ValueType extends string> {
  value: ValueType;
  label: string;
  count?: number;
}

export interface FilterChipsProps<ValueType extends string> {
  label: string;
  options: FilterChipOption<ValueType>[];
  selectedValue: ValueType;
  onSelect: (value: ValueType) => void;
}

export interface SegmentedTabsProps<ValueType extends string> {
  label: string;
  isStretched?: boolean;
  options: FilterChipOption<ValueType>[];
  selectedValue: ValueType;
  onSelect: (value: ValueType) => void;
}

export interface ToggleSwitchProps {
  label: string;
  isOn: boolean;
  onToggle: () => void;
}
