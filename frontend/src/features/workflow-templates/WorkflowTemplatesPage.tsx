import { useNavigate } from "react-router-dom";
import { Button } from "../../shared/components/Button/Button";
import { FilterChips } from "../../shared/components/FilterChips/FilterChips";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { TemplateGrid } from "./components/TemplateGrid/TemplateGrid";
import { useTemplateFilters } from "./hooks/useTemplateFilters";
import "./styles/WorkflowTemplatesPage.css";

export const WorkflowTemplatesPage = () => {
  const navigate = useNavigate();
  const { categoryOptions, selectedCategory, searchText, visibleTemplates, setSelectedCategory, setSearchText } = useTemplateFilters();

  return (
    <PageFrame
      title="Workflow templates"
      actions={
        <Button variant="solid" onClick={() => navigate("/studio/workflows/editor")}>
          <StudioIcon name="plus" />
          New workflow
        </Button>
      }
    >
      <div className="workflow-templates-toolbar">
        <p className="workflow-templates-note">Start from a template, then change any step in the editor.</p>
        <div className="workflow-templates-filters">
          <SearchField label="Search templates" value={searchText} onChange={setSearchText} />
          <FilterChips label="Filter templates by kind" options={categoryOptions} selectedValue={selectedCategory} onSelect={setSelectedCategory} />
        </div>
      </div>
      <TemplateGrid templates={visibleTemplates} />
    </PageFrame>
  );
};
