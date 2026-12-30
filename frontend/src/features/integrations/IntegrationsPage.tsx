import { useState } from "react";
import { FilterChips } from "../../shared/components/FilterChips/FilterChips";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { PageToolbar } from "../../shared/components/PageToolbar/PageToolbar";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { SegmentedTabs } from "../../shared/components/SegmentedTabs/SegmentedTabs";
import { useToast } from "../../shared/hooks/useToast";
import type { FilterChipOption } from "../../shared/interfaces/pageFrame";
import type { Integration } from "../../shared/types/integration";
import { ConnectDialog } from "./components/ConnectDialog/ConnectDialog";
import { ConnectorsTab } from "./components/ConnectorsTab/ConnectorsTab";
import { ToolsTab } from "./components/ToolsTab/ToolsTab";
import { useIntegrations } from "./hooks/useIntegrations";
import type { IntegrationSection } from "./interfaces/integrations";

const sectionOptions: FilterChipOption<IntegrationSection>[] = [
  { value: "apps", label: "Apps" },
  { value: "connectors", label: "MCP servers" },
];

export const IntegrationsPage = () => {
  const integrationState = useIntegrations();
  const [pendingIntegration, setPendingIntegration] = useState<Integration>();
  const { showToast } = useToast();

  const confirmConnect = () => {
    if (!pendingIntegration) {
      return;
    }
    integrationState.connectIntegration(pendingIntegration.id);
    showToast({ tone: "success", title: `${pendingIntegration.name} connected`, description: `${pendingIntegration.usedBy.join(" and ")} can use it from the next run.` });
    setPendingIntegration(undefined);
  };

  return (
    <PageFrame
      title="Integrations"
      iconName="plug"
      description="Connect the apps Helm reads from and writes to, and see what each agent may do there."
      metaItems={[
        { iconName: "plug", label: `${integrationState.connectedCount} of ${integrationState.totalCount} connected` },
        { iconName: "server", label: `${integrationState.connectors.length} MCP servers` },
      ]}
    >
      <PageToolbar leading={<SegmentedTabs label="Integration sections" options={sectionOptions} selectedValue={integrationState.section} onSelect={integrationState.setSection} />}>
        {integrationState.section === "apps" ? (
          <>
            <SearchField label="Search apps" value={integrationState.searchText} onChange={integrationState.setSearchText} />
            <FilterChips label="Filter apps by group" options={integrationState.groupOptions} selectedValue={integrationState.selectedGroup} onSelect={integrationState.setSelectedGroup} />
          </>
        ) : null}
      </PageToolbar>
      {integrationState.section === "apps" ? (
        <ToolsTab integrations={integrationState.visibleIntegrations} groupDescription={integrationState.groupDescription} onConnect={setPendingIntegration} />
      ) : (
        <ConnectorsTab connectors={integrationState.connectors} />
      )}
      {pendingIntegration ? <ConnectDialog integration={pendingIntegration} onConfirm={confirmConnect} onCancel={() => setPendingIntegration(undefined)} /> : null}
    </PageFrame>
  );
};
