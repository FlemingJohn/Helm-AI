import { projectDetails } from "../../../shared/mock-data/projectDetails";
import { projectsWithVessels } from "./useProjects";

export const useProjectDetail = (projectId: string | undefined) => {
  const project = projectsWithVessels.find((candidate) => candidate.summary.id === projectId);
  const detail = projectDetails.find((candidate) => candidate.projectId === projectId);
  return { project, detail };
};
