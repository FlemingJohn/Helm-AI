import type { FilterChipOption } from "../../../shared/interfaces/pageFrame";
import type { Integration, McpConnector } from "../../../shared/types/integration";
import type { IntegrationGroupContent } from "../content/integrationGroups";

export type IntegrationSection = "apps" | "connectors";

export type GroupFilterOption = FilterChipOption<string>;

export interface ToolsTabProps {
  integrations: Integration[];
  groupDescription: string;
  isLoading: boolean;
  onConnect: (integration: Integration) => void;
  onManage: (integration: Integration) => void;
}

export interface IntegrationCardProps {
  integration: Integration;
  group: IntegrationGroupContent | undefined;
  onConnect: () => void;
  onManage: () => void;
}

export interface ConnectorsTabProps {
  connectors: McpConnector[];
  onAddServer: () => void;
}

export interface ConnectDialogProps {
  integration: Integration;
  onConfirm: () => void;
  onCancel: () => void;
}
