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
  const { searchText, setSearchText, getAgents } = useAgentFilters();
  const isLoading = useSimulatedLoading();

  return (
    <PageFrame
      title="Agents"
      iconName="agent"
      description="Agents do the reading and drafting inside your workflows, each with its own tools and instructions."
      metaItems={[
        { iconName: "shield", label: `${getAgents("system").length} system` },
        { iconName: "users", label: `${getAgents("custom").length} custom` },
      ]}
      actions={
        <Button variant="solid">
          <StudioIcon name="plus" />
          Create agent
        </Button>
      }
    >
      <div className="agents-page">
        <PageToolbar>
          <SearchField label="Search agents" value={searchText} onChange={setSearchText} />
        </PageToolbar>
        {agentSections.map((section) => (
          <AgentSection key={section.origin} content={section} agents={getAgents(section.origin)} isLoading={isLoading} />
        ))}
      </div>
    </PageFrame>
  );
};
