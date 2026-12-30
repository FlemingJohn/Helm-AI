import type { SettingsLinkGroup, ThemeOption } from "../interfaces/settings";

export const settingsLinkGroups: SettingsLinkGroup[] = [
  {
    title: "Account",
    links: [
      { section: "profile", label: "Profile", iconName: "user" },
      { section: "appearance", label: "Appearance", iconName: "sun" },
    ],
  },
  {
    title: "Workspace",
    links: [
      { section: "organisation", label: "Organisation", iconName: "folder" },
      { section: "members", label: "Members", iconName: "users" },
      { section: "usage", label: "Usage", iconName: "chart" },
    ],
  },
];

export const themeOptions: ThemeOption[] = [
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" },
  { value: "system", label: "System" },
];
