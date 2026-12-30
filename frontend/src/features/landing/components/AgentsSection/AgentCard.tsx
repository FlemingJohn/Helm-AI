import { Link } from "react-router-dom";
import { TexturedBackdrop } from "../../../../shared/components/TexturedBackdrop/TexturedBackdrop";
import type { AgentCardProps } from "../../interfaces/agents";
import { AgentIllustration } from "./AgentIllustration";

export const AgentCard = ({ agent, isExpanded, onExpand }: AgentCardProps) => (
  <article
    className={isExpanded ? "agent-card agent-card-expanded" : "agent-card"}
    onMouseEnter={onExpand}
    onFocus={onExpand}
  >
    <TexturedBackdrop tone={agent.tone} />
    <AgentIllustration illustrationName={agent.illustrationName} />
    <span className="agent-card-shade" />
    <span className="agent-card-number">{agent.numberLabel}</span>
    <div className="agent-card-body">
      <h3 className="agent-card-name">{agent.name}</h3>
      <div className="agent-card-details">
        <div className="agent-card-details-inner">
          <p className="agent-card-summary">{agent.summary}</p>
          <div className="agent-card-actions">
            <Link to={agent.studioPath} className="agent-card-primary">
              Open in studio
            </Link>
            <a href="#run-diagram" className="agent-card-secondary">
              {agent.secondaryLabel}
            </a>
          </div>
        </div>
      </div>
    </div>
  </article>
);
