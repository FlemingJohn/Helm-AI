import type { HelmLogoProps, HelmLogoVariant } from "../../interfaces/helmLogo";

const logoSources: Record<HelmLogoVariant, string> = {
  "header-dark": "/helm-header-dark.svg",
  "header-light": "/helm-header-light.svg",
  "mark-dark": "/helm-mark-dark.svg",
  "full-dark": "/helm-logo-dark.svg",
};

export const HelmLogo = ({ variant, className }: HelmLogoProps) => (
  <img className={className} src={logoSources[variant]} alt="Helm" />
);
