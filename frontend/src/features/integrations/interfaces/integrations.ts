import type { FilterChipOption } from "../../../shared/interfaces/pageFrame";
import type { Integration, McpConnector } from "../../../shared/types/integration";
import type { IntegrationGroupContent } from "../content/integrationGroups";

export type IntegrationSection = "apps" | "connectors";

export type InstallFilter = "all" | "installed" | "not_installed";

export type InstallFilterOption = FilterChipOption<InstallFilter>;

export interface IntegrationGroup {
  content: IntegrationGroupContent;
  integrations: Integration[];
}

export interface ToolsTabProps {
  groups: IntegrationGroup[];
  onConnect: (integration: Integration) => void;
}

export interface IntegrationCardProps {
  integration: Integration;
  onConnect: () => void;
}

export interface ConnectorsTabProps {
  connectors: McpConnector[];
}

export interface ConnectDialogProps {
  integration: Integration;
  onConfirm: () => void;
  onCancel: () => void;
}
