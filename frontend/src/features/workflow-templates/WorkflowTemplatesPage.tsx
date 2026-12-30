import { useNavigate } from "react-router-dom";
import { Button } from "../../shared/components/Button/Button";
import { FilterChips } from "../../shared/components/FilterChips/FilterChips";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { PageToolbar } from "../../shared/components/PageToolbar/PageToolbar";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { TemplateGrid } from "./components/TemplateGrid/TemplateGrid";
import { useTemplateFilters } from "./hooks/useTemplateFilters";

export const WorkflowTemplatesPage = () => {
  const navigate = useNavigate();
  const { categoryOptions, selectedCategory, searchText, visibleTemplates, setSelectedCategory, setSearchText } = useTemplateFilters();

  return (
    <PageFrame
      title="Workflow templates"
      iconName="grid"
      description="Ready-made workflows for quoting, tenders, rule checks and reports that you can change in the editor."
      actions={
        <Button variant="solid" onClick={() => navigate("/studio/workflows/editor")}>
          <StudioIcon name="plus" />
          New workflow
        </Button>
      }
    >
      <PageToolbar>
        <SearchField label="Search templates" value={searchText} onChange={setSearchText} />
        <FilterChips label="Filter templates by kind" options={categoryOptions} selectedValue={selectedCategory} onSelect={setSelectedCategory} />
      </PageToolbar>
      <TemplateGrid templates={visibleTemplates} />
    </PageFrame>
  );
};
