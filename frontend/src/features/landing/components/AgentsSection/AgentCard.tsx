import { Link } from "react-router-dom";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { AgentCardProps } from "../../interfaces/agents";

export const AgentCard = ({ agent, isExpanded, onExpand }: AgentCardProps) => (
  <article
    className={isExpanded ? "agent-card agent-card-expanded" : "agent-card"}
    onMouseEnter={onExpand}
    onFocus={onExpand}
  >
    <div className="agent-card-visual">
      <span className="agent-card-icon">
        <StudioIcon name={agent.iconName} size={22} />
      </span>
    </div>
    <div className="agent-card-body">
      <h3 className="agent-card-name">{agent.name}</h3>
      <p className="agent-card-summary">{agent.summary}</p>
      <ul className="agent-card-outcomes">
        {agent.outcomes.map((outcome) => (
          <li key={outcome}>{outcome}</li>
        ))}
      </ul>
      <Link to={agent.studioPath} className="agent-card-link">
        Open in studio
        <StudioIcon name="arrow-right" size={14} />
      </Link>
    </div>
  </article>
);
