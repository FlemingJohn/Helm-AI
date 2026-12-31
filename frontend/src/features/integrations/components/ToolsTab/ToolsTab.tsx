import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import { Pagination } from "../../../../shared/components/Pagination/Pagination";
import { Skeleton } from "../../../../shared/components/Skeleton/Skeleton";
import { usePagedItems } from "../../../../shared/hooks/usePagedItems";
import { integrationGroups } from "../../content/integrationGroups";
import type { ToolsTabProps } from "../../interfaces/integrations";
import { IntegrationCard } from "./IntegrationCard";
import "../../styles/ToolsTab.css";

const integrationPageSizes = [6, 12, 24];

export const ToolsTab = ({ integrations, groupDescription, isLoading, onConnect, onManage }: ToolsTabProps) => {
  const { pageItems, hasPages, pagination } = usePagedItems(integrations, integrationPageSizes);

  if (isLoading) {
    return <Skeleton shape="card" count={3} />;
  }

  if (integrations.length === 0) {
    return <EmptyState iconName="plug" title="No apps match" description="Try another word or pick All." />;
  }

  return (
    <div className="tools-tab">
      <MetaLine iconName="info">{groupDescription}</MetaLine>
      <div className="tools-tab-grid">
        {pageItems.map((integration) => (
          <IntegrationCard
            key={integration.id}
            integration={integration}
            group={integrationGroups.find((group) => group.name === integration.groupName)}
            onConnect={() => onConnect(integration)}
            onManage={() => onManage(integration)}
          />
        ))}
      </div>
      {hasPages ? <Pagination unitLabel="Apps" {...pagination} /> : null}
    </div>
  );
};
