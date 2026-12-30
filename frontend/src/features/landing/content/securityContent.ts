import type { SecurityBadge, SecurityPoint } from "../interfaces/security";

export const securityPoints: SecurityPoint[] = [
  { title: "Runs in your Google Cloud", description: "Agents run inside your own project, in the region you choose.", iconName: "cloud" },
  { title: "Named approvers", description: "Each workflow names who signs off, and nothing goes out before they do.", iconName: "shield" },
  { title: "Every step recorded", description: "Inputs, decisions, cost and the sign-off are kept for every run.", iconName: "history" },
  { title: "No training on your data", description: "Your rates and drawings are used for the work and never to train models.", iconName: "eye-off" },
];

export const securityBadges: SecurityBadge[] = [
  { title: "AUDIT", subtitle: "every run" },
  { title: "SIGN-OFF", subtitle: "required" },
];
