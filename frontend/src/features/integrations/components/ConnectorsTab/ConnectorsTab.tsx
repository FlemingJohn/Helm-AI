import { Button } from "../../../../shared/components/Button/Button";
import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { ConnectorsTabProps } from "../../interfaces/integrations";
import "../../styles/ConnectorsTab.css";

export const ConnectorsTab = ({ connectors }: ConnectorsTabProps) => {
  if (connectors.length === 0) {
    return (
      <div className="connectors-tab-empty">
        <EmptyState
          iconName="plug"
          title="No MCP connectors added yet"
          description="Connect a remote MCP server so agents can use its tools during a chat or a workflow run."
          action={
            <Button variant="solid">
              <StudioIcon name="plus" />
              Add MCP connector
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <table className="connectors-tab-table">
      <thead>
        <tr>
          <th>Connector</th>
          <th>Who can use it</th>
          <th>Tools</th>
          <th>Added by</th>
        </tr>
      </thead>
      <tbody>
        {connectors.map((connector) => (
          <tr key={connector.id}>
            <td>{connector.name}</td>
            <td>{connector.availability}</td>
            <td>{connector.toolCount}</td>
            <td>{connector.addedBy}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
