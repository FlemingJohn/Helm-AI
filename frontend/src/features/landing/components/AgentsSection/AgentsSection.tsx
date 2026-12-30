import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import { agentProducts } from "../../content/agentsContent";
import { useExpandedAgent } from "../../hooks/useExpandedAgent";
import { AgentCard } from "./AgentCard";
import "../../styles/AgentsSection.css";

export const AgentsSection = () => {
  const { expandedAgentId, expandAgent } = useExpandedAgent("quotation-copilot");

  return (
    <section className="agents-section" id="agents">
      <div className="agents-section-inner">
        <Reveal className="agents-section-heading">
          <p className="text-eyebrow agents-section-eyebrow">Choose where to start</p>
          <h2 className="text-section-title">
            Three agents for the work
            <br />
            your team repeats every week<span className="text-signal-stop">.</span>
          </h2>
        </Reveal>

        <div className="agents-section-cards">
          {agentProducts.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              isExpanded={agent.id === expandedAgentId}
              onExpand={() => expandAgent(agent.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
