export type HelmLogoVariant = "header-dark" | "header-light" | "mark-dark" | "full-dark";

export interface HelmLogoProps {
  variant: HelmLogoVariant;
  className?: string;
}

export type HelmWheelMarkMotion = "steer" | "still" | "spin";

export interface HelmWheelMarkProps {
  motion?: HelmWheelMarkMotion;
}
