import { StageTrack } from "../../../../shared/components/StageTrack/StageTrack";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { projectStages } from "../../../../shared/mock-data/projectSummaries";
import type { ProjectOverviewProps } from "../../interfaces/projects";
import "../../styles/ProjectOverview.css";

export const ProjectOverview = ({ project }: ProjectOverviewProps) => (
  <section className="project-overview" aria-label="Project stage">
    <StageTrack label="Project stages" stages={projectStages} currentStageIndex={project.summary.stageIndex} />
    <p className="project-overview-next">
      <StudioIcon name="spark" size={14} />
      Next: {project.summary.nextStep}
    </p>
  </section>
);
