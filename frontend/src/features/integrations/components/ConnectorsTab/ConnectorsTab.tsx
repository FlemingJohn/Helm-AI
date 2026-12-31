import { Button } from "../../../../shared/components/Button/Button";
import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { McpConnector } from "../../../../shared/types/integration";
import type { ConnectorsTabProps } from "../../interfaces/integrations";
import "../../styles/ConnectorsTab.css";

const connectorColumns: DataTableColumn<McpConnector>[] = [
  { id: "connector", header: "Connector", renderCell: (connector) => connector.name },
  { id: "availability", header: "Who can use it", cellKind: "muted", renderCell: (connector) => connector.availability },
  { id: "tools", header: "Tools", cellKind: "number", renderCell: (connector) => connector.toolCount },
  { id: "added-by", header: "Added by", cellKind: "muted", renderCell: (connector) => connector.addedBy },
];

export const ConnectorsTab = ({ connectors, onAddServer }: ConnectorsTabProps) => {
  if (connectors.length === 0) {
    return (
      <div className="connectors-tab-empty">
        <EmptyState
          iconName="plug"
          title="No MCP servers added yet"
          description="An MCP server gives agents new tools, like a class society database or your own pricing service. Add one by its address and pick which agents can use it."
          action={
            <Button variant="solid" onClick={onAddServer}>
              <StudioIcon name="plus" />
              Add MCP server
            </Button>
          }
        />
      </div>
    );
  }

  return <DataTable label="MCP servers" columns={connectorColumns} rows={connectors} getRowId={(connector) => connector.id} />;
};
