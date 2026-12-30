import type { StudioIconName } from "./icon";

export type IconButtonVariant = "ghost" | "outlined" | "dashed";

export interface IconButtonProps {
  iconName: StudioIconName;
  label: string;
  onClick?: () => void;
  variant?: IconButtonVariant;
  isActive?: boolean;
  isDisabled?: boolean;
  iconSize?: number;
}
