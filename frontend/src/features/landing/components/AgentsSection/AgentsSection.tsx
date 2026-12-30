import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import { agentProducts } from "../../content/agentsContent";
import { useExpandedAgent } from "../../hooks/useExpandedAgent";
import { AgentCard } from "./AgentCard";
import "../../styles/AgentsSection.css";

export const AgentsSection = () => {
  const { expandedAgentId, expandAgent } = useExpandedAgent("tender-scout");

  return (
    <section className="agents-section" id="agents" data-header-theme="light">
      <div className="agents-section-inner">
        <Reveal className="agents-section-heading">
          <div>
            <p className="text-eyebrow agents-section-eyebrow">Get started</p>
            <h2 className="text-section-title">Choose where to start</h2>
          </div>
          <p className="agents-section-subtext">Three agents, one for each job your team repeats.</p>
        </Reveal>

        <Reveal delayStep={1}>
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
        </Reveal>
      </div>
    </section>
  );
};
