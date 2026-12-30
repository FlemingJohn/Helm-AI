import { Button } from "../../shared/components/Button/Button";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { ProjectGrid } from "./components/ProjectGrid/ProjectGrid";
import { useProjects } from "./hooks/useProjects";
import "./styles/ProjectsPage.css";

export const ProjectsPage = () => {
  const { searchText, setSearchText, visibleProjects } = useProjects();

  return (
    <PageFrame
      title="Projects"
      actions={
        <Button variant="solid">
          <StudioIcon name="plus" />
          New project
        </Button>
      }
    >
      <div className="projects-page-toolbar">
        <p className="projects-page-note">One project for each vessel or client job. Its quotes, tenders and rule checks stay together.</p>
        <SearchField label="Search projects" value={searchText} onChange={setSearchText} />
      </div>
      <ProjectGrid projects={visibleProjects} />
    </PageFrame>
  );
};
