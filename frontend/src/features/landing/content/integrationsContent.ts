import type { IntegrationNode, RuntimeOption } from "../interfaces/integrations";

export const integrationNodes: IntegrationNode[] = [
  { label: "Excel rate sheets", iconName: "sheet", isNative: true, isLarge: false, leftPercent: 8, topPercent: 26 },
  { label: "Email enquiries", iconName: "mail", isNative: true, isLarge: false, leftPercent: 29, topPercent: 18 },
  { label: "Google Drive", iconName: "folder", isNative: true, isLarge: true, leftPercent: 25, topPercent: 63 },
  { label: "Tender portals", iconName: "globe", isNative: false, isLarge: false, leftPercent: 3, topPercent: 72 },
  { label: "Drawings", iconName: "drawing", isNative: false, isLarge: false, leftPercent: 44, topPercent: 80 },
  { label: "Rule books", iconName: "book", isNative: false, isLarge: false, leftPercent: 61, topPercent: 87 },
  { label: "Google Cloud", iconName: "cloud", isNative: false, isLarge: false, leftPercent: 74, topPercent: 20 },
  { label: "Database", iconName: "server", isNative: false, isLarge: false, leftPercent: 93, topPercent: 35 },
  { label: "Messages", iconName: "message", isNative: false, isLarge: true, leftPercent: 81, topPercent: 68 },
  { label: "Calendar", iconName: "clock", isNative: false, isLarge: false, leftPercent: 95, topPercent: 80 },
];

export const runtimeOptions: RuntimeOption[] = [
  { label: "Your Google Cloud", iconName: "cloud" },
  { label: "Helm Cloud", iconName: "server" },
  { label: "On your laptop", iconName: "laptop" },
];
