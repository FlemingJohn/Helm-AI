import { Button } from "../../shared/components/Button/Button";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { PageToolbar } from "../../shared/components/PageToolbar/PageToolbar";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { useSimulatedLoading } from "../../shared/hooks/useSimulatedLoading";
import { ProjectGrid } from "./components/ProjectGrid/ProjectGrid";
import { ProjectStats } from "./components/ProjectStats/ProjectStats";
import { useProjects } from "./hooks/useProjects";
import "./styles/ProjectsPage.css";

export const ProjectsPage = () => {
  const { searchText, setSearchText, visibleProjects, projectStats } = useProjects();
  const isLoading = useSimulatedLoading();

  return (
    <PageFrame
      title="Projects"
      iconName="anchor"
      description="Keeps the quotes, tenders and rule checks for each vessel or client job in one place."
      metaItems={[{ iconName: "anchor", label: `${projectStats.activeCount} active projects` }]}
      actions={
        <Button variant="solid">
          <StudioIcon name="plus" />
          New project
        </Button>
      }
    >
      <div className="projects-page">
        <ProjectStats summary={projectStats} />
        <PageToolbar note="Open a project to see its quotes, tenders, checks and activity.">
          <SearchField label="Search projects" value={searchText} onChange={setSearchText} />
        </PageToolbar>
        <ProjectGrid projects={visibleProjects} isLoading={isLoading} />
      </div>
    </PageFrame>
  );
};
