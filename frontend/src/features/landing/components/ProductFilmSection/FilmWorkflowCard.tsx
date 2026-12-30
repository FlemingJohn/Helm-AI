import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { FilmWorkflowCardProps } from "../../interfaces/productFilm";

export const FilmWorkflowCard = ({ workflow }: FilmWorkflowCardProps) => (
  <article className="film-workflow-card">
    <div className="film-workflow-card-top">
      <span className="film-workflow-card-icon">
        <StudioIcon name={workflow.iconName} size={16} />
      </span>
      <span className="film-workflow-card-tools">
        {workflow.toolIconNames.map((toolIconName) => (
          <StudioIcon key={toolIconName} name={toolIconName} size={14} />
        ))}
      </span>
    </div>
    <h3 className="film-workflow-card-title">{workflow.title}</h3>
    <p className="film-workflow-card-description">{workflow.description}</p>
  </article>
);
