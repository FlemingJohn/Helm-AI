import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { ProjectCardProps } from "../../interfaces/projects";
import { ProjectCount } from "./ProjectCount";

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const { summary, vessel } = project;
  const hasOpenFindings = summary.openFindingCount > 0;

  return (
    <article className="project-card">
      <header className="project-card-header">
        <span className="project-card-icon">
          <StudioIcon name="anchor" />
        </span>
        <StatusBadge label={summary.stage} tone="neutral" />
      </header>
      <h2 className="project-card-title">{vessel?.name ?? "Unnamed vessel"}</h2>
      <p className="project-card-meta">
        {vessel ? `${vessel.vesselType} · ${vessel.lengthInMetres} m · ${vessel.owner}` : "No vessel details"}
      </p>
      <div className="project-card-counts">
        <ProjectCount label="Quotes" value={summary.quotationCount} />
        <ProjectCount label="Tenders" value={summary.tenderCount} />
        <ProjectCount label="Rule checks" value={summary.ruleCheckCount} />
      </div>
      <footer className="project-card-footer">
        <span className={hasOpenFindings ? "project-card-findings project-card-findings-open" : "project-card-findings"}>
          <StudioIcon name={hasOpenFindings ? "alert" : "check"} size={14} />
          {hasOpenFindings ? `${summary.openFindingCount} open findings` : "No open findings"}
        </span>
        <span>Updated {formatDate(summary.updatedOn)}</span>
      </footer>
    </article>
  );
};
