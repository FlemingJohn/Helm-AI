import type { SidebarLink } from "../interfaces/navigation";

export const sidebarLinks: SidebarLink[] = [
  { id: "dashboard", label: "Dashboard", path: "/studio", iconName: "dashboard" },
  { id: "quotations", label: "Quotation Copilot", path: "/studio/quotations", iconName: "quotation", badgeCount: 1 },
  { id: "tenders", label: "Tender Scout", path: "/studio/tenders", iconName: "tender", badgeCount: 2 },
  { id: "hull-checks", label: "Hull Rule Check", path: "/studio/hull-checks", iconName: "hull", badgeCount: 3 },
  { id: "runs", label: "Workflow runs", path: "/studio/runs", iconName: "run" },
];
