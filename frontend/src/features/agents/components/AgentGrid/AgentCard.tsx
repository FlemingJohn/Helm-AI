import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { formatCount } from "../../../../shared/formatters/formatCount";
import type { AgentCardProps } from "../../interfaces/agents";

export const AgentCard = ({ agent }: AgentCardProps) => (
  <article className="studio-agent-card">
    <header className="studio-agent-card-header">
      <span className="studio-agent-card-icon">
        <StudioIcon name="agent" />
      </span>
      <span className="studio-agent-card-names">
        <span className="studio-agent-card-name">{agent.name}</span>
        <span className="studio-agent-card-slug">{agent.slug}</span>
      </span>
      <span className="studio-agent-card-origin">{agent.origin === "system" ? "System" : "Custom"}</span>
    </header>
    <p className="studio-agent-card-description">{agent.description}</p>
    <footer className="studio-agent-card-footer">
      <span>
        {formatCount(agent.toolCount, "tool", "tools")} · {formatCount(agent.skillCount, "skill", "skills")}
      </span>
      <span>{agent.madeBy}</span>
    </footer>
  </article>
);
