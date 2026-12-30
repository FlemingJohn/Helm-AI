import { Button } from "../../shared/components/Button/Button";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { PageToolbar } from "../../shared/components/PageToolbar/PageToolbar";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { useSimulatedLoading } from "../../shared/hooks/useSimulatedLoading";
import { AgentSection } from "./components/AgentSection/AgentSection";
import { agentSections } from "./content/agentSections";
import { useAgentFilters } from "./hooks/useAgentFilters";
import "./styles/AgentsPage.css";

export const AgentsPage = () => {
  const { searchText, setSearchText, getAgents, totalCount } = useAgentFilters();
  const isLoading = useSimulatedLoading();

  return (
    <PageFrame
      title="Agents"
      description="Agents do the reading and drafting inside your workflows. Each one has its own tools, skills and instructions."
      actions={
        <Button variant="solid">
          <StudioIcon name="plus" />
          Create agent
        </Button>
      }
    >
      <div className="agents-page">
        <PageToolbar note={`${totalCount} agents in this workspace.`}>
          <SearchField label="Search agents" value={searchText} onChange={setSearchText} />
        </PageToolbar>
        {agentSections.map((section) => (
          <AgentSection key={section.origin} content={section} agents={getAgents(section.origin)} isLoading={isLoading} />
        ))}
      </div>
    </PageFrame>
  );
};
