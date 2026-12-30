import type { ProjectCountProps } from "../../interfaces/projects";

export const ProjectCount = ({ label, value }: ProjectCountProps) => (
  <span className="project-count">
    <span className="project-count-value">{value}</span>
    <span className="project-count-label">{label}</span>
  </span>
);
