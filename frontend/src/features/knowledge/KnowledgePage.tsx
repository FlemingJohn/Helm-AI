import { Button } from "../../shared/components/Button/Button";
import { FilterChips } from "../../shared/components/FilterChips/FilterChips";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { useToggle } from "../../shared/hooks/useToggle";
import { KnowledgeSwitch } from "./components/KnowledgeSwitch/KnowledgeSwitch";
import { KnowledgeTable } from "./components/KnowledgeTable/KnowledgeTable";
import { useKnowledgeFilters } from "./hooks/useKnowledgeFilters";
import "./styles/KnowledgePage.css";

export const KnowledgePage = () => {
  const readBeforeAnswering = useToggle(true);
  const { kindOptions, selectedKind, searchText, visibleDocuments, setSelectedKind, setSearchText } = useKnowledgeFilters();

  return (
    <PageFrame
      title="Knowledge"
      actions={
        <Button variant="solid">
          <StudioIcon name="upload" />
          Upload documents
        </Button>
      }
    >
      <KnowledgeSwitch isOn={readBeforeAnswering.isOn} onToggle={readBeforeAnswering.toggle} />
      <div className="knowledge-page-toolbar">
        <FilterChips label="Filter documents by kind" options={kindOptions} selectedValue={selectedKind} onSelect={setSelectedKind} />
        <SearchField label="Search documents" value={searchText} onChange={setSearchText} />
      </div>
      <KnowledgeTable documents={visibleDocuments} />
    </PageFrame>
  );
};
