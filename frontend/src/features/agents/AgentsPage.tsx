import { Button } from "../../shared/components/Button/Button";
import { FilterChips } from "../../shared/components/FilterChips/FilterChips";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { PageToolbar } from "../../shared/components/PageToolbar/PageToolbar";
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
      <PageToolbar note="System agents are made by Helm. Custom agents are versions your team has tuned.">
        <SearchField label="Search agents" value={searchText} onChange={setSearchText} />
        <FilterChips label="Filter agents" options={originOptions} selectedValue={selectedOrigin} onSelect={setSelectedOrigin} />
      </PageToolbar>
      <AgentGrid agents={visibleAgents} />
      <footer className="agents-page-footer">1–{visibleAgents.length} of {formatCount(visibleAgents.length, "agent", "agents")}</footer>
    </PageFrame>
  );
};
