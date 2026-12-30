import { useLocation } from "react-router-dom";
import { sidebarLinks } from "../mock-data/sidebarLinks";
import type { SidebarMode } from "../interfaces/navigation";

const workflowPaths = ["/studio/workflows", "/studio/runs"];

export const useSidebarMode = () => {
  const location = useLocation();

  const isWorkflowPath = workflowPaths.some((path) => location.pathname.startsWith(path));
  const activeMode: SidebarMode = isWorkflowPath ? "workflows" : "ask";
  const visibleLinks = sidebarLinks.filter((link) => link.modes.includes(activeMode));

  return { activeMode, visibleLinks };
};
