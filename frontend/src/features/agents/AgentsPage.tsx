import { Button } from "../../shared/components/Button/Button";
import { FilterChips } from "../../shared/components/FilterChips/FilterChips";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { formatCount } from "../../shared/formatters/formatCount";
import { AgentGrid } from "./components/AgentGrid/AgentGrid";
import { useAgentFilters } from "./hooks/useAgentFilters";
import "./styles/AgentsPage.css";

export const AgentsPage = () => {
  const { originOptions, selectedOrigin, searchText, visibleAgents, setSelectedOrigin, setSearchText } = useAgentFilters();

  return (
    <PageFrame
      title="Agents"
      actions={
        <Button variant="solid">
          <StudioIcon name="plus" />
          Create agent
        </Button>
      }
      bodyClassName="agents-page-body"
    >
      <div className="agents-page-toolbar">
        <p className="agents-page-note">System agents are made by Helm. Custom agents are versions your team has tuned.</p>
        <div className="agents-page-filters">
          <SearchField label="Search agents" value={searchText} onChange={setSearchText} />
          <FilterChips label="Filter agents" options={originOptions} selectedValue={selectedOrigin} onSelect={setSelectedOrigin} />
        </div>
      </div>
      <AgentGrid agents={visibleAgents} />
      <footer className="agents-page-footer">1–{visibleAgents.length} of {formatCount(visibleAgents.length, "agent", "agents")}</footer>
    </PageFrame>
  );
};
