import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import { Skeleton } from "../../../../shared/components/Skeleton/Skeleton";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { integrationGroups } from "../../content/integrationGroups";
import type { ToolsTabProps } from "../../interfaces/integrations";
import { IntegrationCard } from "./IntegrationCard";
import "../../styles/ToolsTab.css";

export const ToolsTab = ({ integrations, groupDescription, isLoading, onConnect, onManage }: ToolsTabProps) => {
  if (isLoading) {
    return <Skeleton shape="card" count={3} />;
  }

  if (integrations.length === 0) {
    return <EmptyState iconName="plug" title="No apps match" description="Try another word or pick All." />;
  }

  return (
    <div className="tools-tab">
      <p className="tools-tab-note">
        <StudioIcon name="lightbulb" size={14} />
        {groupDescription}
      </p>
      <div className="tools-tab-grid">
        {integrations.map((integration) => (
          <IntegrationCard
            key={integration.id}
            integration={integration}
            group={integrationGroups.find((group) => group.name === integration.groupName)}
            onConnect={() => onConnect(integration)}
            onManage={() => onManage(integration)}
          />
        ))}
      </div>
    </div>
  );
};
