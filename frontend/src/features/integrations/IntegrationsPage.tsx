import { FilterChips } from "../../shared/components/FilterChips/FilterChips";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { SegmentedTabs } from "../../shared/components/SegmentedTabs/SegmentedTabs";
import type { FilterChipOption } from "../../shared/interfaces/pageFrame";
import { ConnectorsTab } from "./components/ConnectorsTab/ConnectorsTab";
import { ToolsTab } from "./components/ToolsTab/ToolsTab";
import { useIntegrations } from "./hooks/useIntegrations";
import type { IntegrationSection } from "./interfaces/integrations";
import "./styles/IntegrationsPage.css";

const sectionOptions: FilterChipOption<IntegrationSection>[] = [
  { value: "tools", label: "Tools" },
  { value: "connectors", label: "MCP connectors" },
];

export const IntegrationsPage = () => {
  const { section, setSection, installFilter, setInstallFilter, installFilterOptions, searchText, setSearchText, visibleGroups, connectors } =
    useIntegrations();

  return (
    <PageFrame title="Integrations">
      <div className="integrations-page-toolbar">
        <SegmentedTabs label="Integration sections" options={sectionOptions} selectedValue={section} onSelect={setSection} />
        {section === "tools" ? (
          <div className="integrations-page-filters">
            <SearchField label="Search integrations" value={searchText} onChange={setSearchText} />
            <FilterChips label="Filter integrations by status" options={installFilterOptions} selectedValue={installFilter} onSelect={setInstallFilter} />
          </div>
        ) : null}
      </div>
      {section === "tools" ? <ToolsTab groups={visibleGroups} /> : <ConnectorsTab connectors={connectors} />}
    </PageFrame>
  );
};
