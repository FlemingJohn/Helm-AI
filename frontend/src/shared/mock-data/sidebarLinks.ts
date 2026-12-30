import type { SidebarLink, SidebarModeOption } from "../interfaces/navigation";

export const sidebarModeOptions: SidebarModeOption[] = [
  { value: "ask", label: "Ask", path: "/studio" },
  { value: "workflows", label: "Workflows", path: "/studio/workflows" },
];

export const sidebarLinks: SidebarLink[] = [
  { id: "new-chat", label: "New chat", path: "/studio", iconName: "pencil", modes: ["ask"] },
  { id: "quotations", label: "Quotation Copilot", path: "/studio/quotations", iconName: "quotation", modes: ["ask"], badgeCount: 1 },
  { id: "tenders", label: "Tender Scout", path: "/studio/tenders", iconName: "tender", modes: ["ask"], badgeCount: 2 },
  { id: "hull-checks", label: "Hull Rule Check", path: "/studio/hull-checks", iconName: "hull", modes: ["ask"], badgeCount: 3 },
  { id: "new-workflow", label: "New workflow", path: "/studio/workflows/editor", iconName: "plus", modes: ["workflows"] },
  { id: "templates", label: "Workflow templates", path: "/studio/workflows", iconName: "grid", modes: ["workflows"] },
  { id: "runs", label: "Runs and approvals", path: "/studio/runs", iconName: "run", modes: ["workflows"], badgeCount: 2 },
  { id: "projects", label: "Projects", path: "/studio/projects", iconName: "anchor", modes: ["ask", "workflows"] },
  { id: "agents", label: "Agents", path: "/studio/agents", iconName: "agent", modes: ["ask", "workflows"] },
  { id: "integrations", label: "Integrations", path: "/studio/integrations", iconName: "plug", modes: ["ask", "workflows"] },
  { id: "knowledge", label: "Knowledge", path: "/studio/knowledge", iconName: "book", modes: ["ask", "workflows"] },
];
