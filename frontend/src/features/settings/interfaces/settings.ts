import type { StudioIconName } from "../../../shared/interfaces/icon";

export type SettingsSection = "profile" | "appearance" | "organisation" | "members" | "usage";

export type ThemeChoice = "dark" | "light" | "system";

export interface SettingsLink {
  section: SettingsSection;
  label: string;
  iconName: StudioIconName;
}

export interface SettingsLinkGroup {
  title: string;
  links: SettingsLink[];
}

export interface SettingsRailProps {
  activeSection: SettingsSection;
}

export interface ThemeOption {
  value: ThemeChoice;
  label: string;
}

export interface SettingsSectionHeadingProps {
  title: string;
  description: string;
}
