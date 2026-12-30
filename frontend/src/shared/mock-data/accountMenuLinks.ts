import type { AccountMenuLink } from "../interfaces/appShell";

export const accountMenuLinks: AccountMenuLink[] = [
  { label: "Profile", path: "/studio/settings/profile", iconName: "user" },
  { label: "Organisation settings", path: "/studio/settings/organisation", iconName: "folder" },
  { label: "Members", path: "/studio/settings/members", iconName: "users" },
  { label: "Usage", path: "/studio/settings/usage", iconName: "chart" },
];
