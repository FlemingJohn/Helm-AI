import { Avatar } from "../../../../shared/components/Avatar/Avatar";
import { MetaChipRow } from "../../../../shared/components/MetaChip/MetaChipRow";
import { ProgressBar } from "../../../../shared/components/ProgressBar/ProgressBar";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { TileCard } from "../../../../shared/components/TileCard/TileCard";
import { formatDate } from "../../../../shared/formatters/formatDate";
import { formatInitials } from "../../../../shared/formatters/formatInitials";
import { projectStages } from "../../../../shared/mock-data/projectSummaries";
import type { ProjectCardProps } from "../../interfaces/projects";
import { ProjectCount } from "./ProjectCount";

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const { summary, vessel } = project;
  const hasOpenFindings = summary.openFindingCount > 0;

  return (
    <TileCard
      to={`/studio/projects/${summary.id}`}
      iconName="anchor"
      topEnd={<StatusBadge label={summary.stage} tone="neutral" />}
      title={vessel?.name ?? "Unnamed vessel"}
      subtitle={vessel ? vessel.owner : "No owner"}
      footerStart={
        <span className={hasOpenFindings ? "project-card-findings project-card-findings-open" : "project-card-findings"}>
          <StudioIcon name={hasOpenFindings ? "alert" : "check"} size={14} />
          {hasOpenFindings ? `${summary.openFindingCount} open findings` : "No open findings"}
        </span>
      }
      footerEnd={<span>Updated {formatDate(summary.updatedOn)}</span>}
    >
      <MetaChipRow
        label="Vessel details"
        items={[
          { iconName: "anchor", label: vessel ? vessel.vesselType : "Unknown type" },
          { iconName: "ruler", label: vessel ? `${vessel.lengthInMetres} m` : "Unknown length" },
        ]}
      />
      <span className="project-card-stage">
        <span className="project-card-stage-label">
          <span>{projectStages[summary.stageIndex]}</span>
          <span>
            Stage {summary.stageIndex + 1} of {projectStages.length}
          </span>
        </span>
        <ProgressBar label="Project stage" value={summary.stageIndex + 1} max={projectStages.length} tone="positive" width="full" />
      </span>
      <span className="project-card-next">
        <StudioIcon name="arrow-right" size={12} />
        {summary.nextStep}
      </span>
      <span className="project-card-counts">
        <ProjectCount iconName="quotation" label="Quotes" value={summary.quotationCount} />
        <ProjectCount iconName="tender" label="Tenders" value={summary.tenderCount} />
        <ProjectCount iconName="hull" label="Checks" value={summary.ruleCheckCount} />
      </span>
      <span className="project-card-team">
        {summary.memberNames.map((memberName) => (
          <Avatar key={memberName} initials={formatInitials(memberName)} size="small" />
        ))}
      </span>
    </TileCard>
  );
};
