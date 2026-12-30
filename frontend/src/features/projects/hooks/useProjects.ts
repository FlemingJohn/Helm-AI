import { useMemo, useState } from "react";
import { projectSummaries } from "../../../shared/mock-data/projectSummaries";
import { vessels } from "../../../shared/mock-data/vessels";
import type { ProjectStatsSummary, ProjectWithVessel } from "../interfaces/projects";

export const projectsWithVessels: ProjectWithVessel[] = projectSummaries.map((summary) => ({
  summary,
  vessel: vessels.find((vessel) => vessel.id === summary.vesselId),
}));

const projectStats: ProjectStatsSummary = {
  activeCount: projectSummaries.length,
  openValueInRupees: projectSummaries.reduce((total, summary) => total + summary.valueInRupees, 0),
  openFindingCount: projectSummaries.reduce((total, summary) => total + summary.openFindingCount, 0),
  waitingCount: projectSummaries.filter((summary) => summary.quotationCount > 0).length,
};

export const useProjects = () => {
  const [searchText, setSearchText] = useState("");

  const visibleProjects = useMemo(() => {
    const normalisedSearch = searchText.trim().toLowerCase();
    return projectsWithVessels.filter((project) => {
      const searchableText = `${project.vessel?.name ?? ""} ${project.vessel?.owner ?? ""}`.toLowerCase();
      return searchableText.includes(normalisedSearch);
    });
  }, [searchText]);

  return { searchText, setSearchText, visibleProjects, projectStats };
};
