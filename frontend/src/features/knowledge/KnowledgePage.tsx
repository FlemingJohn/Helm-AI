import { Button } from "../../shared/components/Button/Button";
import { FilterChips } from "../../shared/components/FilterChips/FilterChips";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { PageToolbar } from "../../shared/components/PageToolbar/PageToolbar";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { SettingGroup } from "../../shared/components/SettingGroup/SettingGroup";
import { SettingRow } from "../../shared/components/SettingRow/SettingRow";
import { ToggleSwitch } from "../../shared/components/ToggleSwitch/ToggleSwitch";
import { useToggle } from "../../shared/hooks/useToggle";
import { KnowledgeTable } from "./components/KnowledgeTable/KnowledgeTable";
import { useKnowledgeFilters } from "./hooks/useKnowledgeFilters";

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
      <SettingGroup>
        <SettingRow
          title="Read before answering"
          description="Agents read these documents before they quote, score a tender or check a drawing. Applies to every project."
          control={<ToggleSwitch label="Read before answering" isOn={readBeforeAnswering.isOn} onToggle={readBeforeAnswering.toggle} />}
        />
      </SettingGroup>
      <PageToolbar leading={<FilterChips label="Filter documents by kind" options={kindOptions} selectedValue={selectedKind} onSelect={setSelectedKind} />}>
        <SearchField label="Search documents" value={searchText} onChange={setSearchText} />
      </PageToolbar>
      <KnowledgeTable documents={visibleDocuments} />
    </PageFrame>
  );
};
