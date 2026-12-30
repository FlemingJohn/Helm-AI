import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { TileCard } from "../../../../shared/components/TileCard/TileCard";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { ProjectCardProps } from "../../interfaces/projects";
import { ProjectCount } from "./ProjectCount";

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const { summary, vessel } = project;
  const hasOpenFindings = summary.openFindingCount > 0;

  return (
    <TileCard
      iconName="anchor"
      topEnd={<StatusBadge label={summary.stage} tone="neutral" />}
      title={vessel?.name ?? "Unnamed vessel"}
      subtitle={vessel ? `${vessel.vesselType} · ${vessel.lengthInMetres} m · ${vessel.owner}` : "No vessel details"}
      footerStart={
        <span className={hasOpenFindings ? "project-card-findings project-card-findings-open" : "project-card-findings"}>
          <StudioIcon name={hasOpenFindings ? "alert" : "check"} size={14} />
          {hasOpenFindings ? `${summary.openFindingCount} open findings` : "No open findings"}
        </span>
      }
      footerEnd={<span>Updated {formatDate(summary.updatedOn)}</span>}
    >
      <span className="project-card-counts">
        <ProjectCount label="Quotes" value={summary.quotationCount} />
        <ProjectCount label="Tenders" value={summary.tenderCount} />
        <ProjectCount label="Rule checks" value={summary.ruleCheckCount} />
      </span>
    </TileCard>
  );
};
