import { FilterChips } from "../../shared/components/FilterChips/FilterChips";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { PageToolbar } from "../../shared/components/PageToolbar/PageToolbar";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { SegmentedTabs } from "../../shared/components/SegmentedTabs/SegmentedTabs";
import type { FilterChipOption } from "../../shared/interfaces/pageFrame";
import { ConnectorsTab } from "./components/ConnectorsTab/ConnectorsTab";
import { ToolsTab } from "./components/ToolsTab/ToolsTab";
import { useIntegrations } from "./hooks/useIntegrations";
import type { IntegrationSection } from "./interfaces/integrations";

const sectionOptions: FilterChipOption<IntegrationSection>[] = [
  { value: "tools", label: "Tools" },
  { value: "connectors", label: "MCP connectors" },
];

export const IntegrationsPage = () => {
  const { section, setSection, installFilter, setInstallFilter, installFilterOptions, searchText, setSearchText, visibleGroups, connectors } =
    useIntegrations();

  return (
    <PageFrame title="Integrations">
      <PageToolbar leading={<SegmentedTabs label="Integration sections" options={sectionOptions} selectedValue={section} onSelect={setSection} />}>
        {section === "tools" ? (
          <>
            <SearchField label="Search integrations" value={searchText} onChange={setSearchText} />
            <FilterChips label="Filter integrations by status" options={installFilterOptions} selectedValue={installFilter} onSelect={setInstallFilter} />
          </>
        ) : null}
      </PageToolbar>
      {section === "tools" ? <ToolsTab groups={visibleGroups} /> : <ConnectorsTab connectors={connectors} />}
    </PageFrame>
  );
};
