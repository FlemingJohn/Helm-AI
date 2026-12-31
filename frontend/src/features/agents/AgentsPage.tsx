import { Button } from "../../shared/components/Button/Button";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { PageToolbar } from "../../shared/components/PageToolbar/PageToolbar";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { useSimulatedLoading } from "../../shared/hooks/useSimulatedLoading";
import { useToast } from "../../shared/hooks/useToast";
import { AgentSection } from "./components/AgentSection/AgentSection";
import { agentSections } from "./content/agentSections";
import { useAgentFilters } from "./hooks/useAgentFilters";
import "./styles/AgentsPage.css";

export const AgentsPage = () => {
  const { searchText, setSearchText, getAgents } = useAgentFilters();
  const isLoading = useSimulatedLoading();
  const { showToast } = useToast();

  const createAgent = () => {
    showToast({ tone: "success", title: "Custom agent drafted", description: "Copied from the Quotation agent. Give it your own instructions and rate sheets." });
  };

  return (
    <PageFrame
      title="Agents"
      iconName="agent"
      description="Agents do the reading and drafting inside your workflows, each with its own tools and instructions."
      actions={
        <Button variant="solid" onClick={createAgent}>
          <StudioIcon name="plus" />
          Create agent
        </Button>
      }
    >
      <div className="agents-page">
        <PageToolbar leading={<SearchField label="Search agents" value={searchText} onChange={setSearchText} />} note="Copy a system agent to make your own" />
        {agentSections.map((section) => (
          <AgentSection key={section.origin} content={section} agents={getAgents(section.origin)} isLoading={isLoading} onCreate={createAgent} />
        ))}
      </div>
    </PageFrame>
  );
};
