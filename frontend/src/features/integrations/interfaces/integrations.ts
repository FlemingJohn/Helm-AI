import type { FilterChipOption } from "../../../shared/interfaces/pageFrame";
import type { Integration, McpConnector } from "../../../shared/types/integration";

export type IntegrationSection = "tools" | "connectors";

export type InstallFilter = "all" | "installed" | "not_installed";

export type InstallFilterOption = FilterChipOption<InstallFilter>;

export interface IntegrationGroup {
  name: string;
  integrations: Integration[];
}

export interface ToolsTabProps {
  groups: IntegrationGroup[];
}

export interface IntegrationCardProps {
  integration: Integration;
}

export interface ConnectorsTabProps {
  connectors: McpConnector[];
}
