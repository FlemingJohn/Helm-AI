import { useMemo, useState } from "react";
import { projectSummaries } from "../../../shared/mock-data/projectSummaries";
import { vessels } from "../../../shared/mock-data/vessels";
import type { ProjectWithVessel } from "../interfaces/projects";

const projectsWithVessels: ProjectWithVessel[] = projectSummaries.map((summary) => ({
  summary,
  vessel: vessels.find((vessel) => vessel.id === summary.vesselId),
}));

export const useProjects = () => {
  const [searchText, setSearchText] = useState("");

  const visibleProjects = useMemo(() => {
    const normalisedSearch = searchText.trim().toLowerCase();
    return projectsWithVessels.filter((project) => {
      const searchableText = `${project.vessel?.name ?? ""} ${project.vessel?.owner ?? ""}`.toLowerCase();
      return normalisedSearch.length === 0 || searchableText.includes(normalisedSearch);
    });
  }, [searchText]);

  return { searchText, setSearchText, visibleProjects };
};
