import { useNavigate, useParams } from "react-router-dom";
import { Button } from "../../shared/components/Button/Button";
import { EmptyState } from "../../shared/components/EmptyState/EmptyState";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { ProjectOverview } from "./components/ProjectOverview/ProjectOverview";
import { ProjectSidebar } from "./components/ProjectSidebar/ProjectSidebar";
import { ProjectWorkList } from "./components/ProjectWorkList/ProjectWorkList";
import { useProjectDetail } from "./hooks/useProjectDetail";
import "./styles/ProjectDetailPage.css";

export const ProjectDetailPage = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { project, detail } = useProjectDetail(projectId);

  if (!project || !detail) {
    return (
      <PageFrame title="Project not found" backLink={{ label: "Projects", to: "/studio/projects" }}>
        <EmptyState iconName="anchor" title="This project isn't here" description="It may have been archived. Go back to Projects to pick another one." />
      </PageFrame>
    );
  }

  const { vessel, summary } = project;

  return (
    <PageFrame
      title={vessel?.name ?? "Project"}
      iconName="anchor"
      description="Everything for this vessel in one place, with the next step on top."
      metaItems={[
        { iconName: "anchor", label: vessel ? vessel.vesselType : "Unknown type" },
        { iconName: "ruler", label: vessel ? `${vessel.lengthInMetres} m` : "Unknown length" },
        { iconName: "user", label: vessel ? vessel.owner : "Unknown owner" },
        { iconName: "layers", label: summary.stage },
      ]}
      backLink={{ label: "Projects", to: "/studio/projects" }}
      actions={
        <>
          <Button variant="glass" onClick={() => navigate("/studio/hull-checks")}>
            <StudioIcon name="upload" />
            Check a drawing
          </Button>
          <Button variant="solid" onClick={() => navigate("/studio/quotations")}>
            <StudioIcon name="plus" />
            New quote
          </Button>
        </>
      }
    >
      <div className="project-detail-page">
        <ProjectOverview project={project} />
        <div className="project-detail-page-columns">
          <ProjectWorkList detail={detail} />
          <ProjectSidebar project={project} detail={detail} />
        </div>
      </div>
    </PageFrame>
  );
};
