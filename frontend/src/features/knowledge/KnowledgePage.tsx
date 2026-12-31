import { useCallback } from "react";
import { Button } from "../../shared/components/Button/Button";
import { FilterChips } from "../../shared/components/FilterChips/FilterChips";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { PageToolbar } from "../../shared/components/PageToolbar/PageToolbar";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { SettingGroup } from "../../shared/components/SettingGroup/SettingGroup";
import { SettingRow } from "../../shared/components/SettingRow/SettingRow";
import { ToggleSwitch } from "../../shared/components/ToggleSwitch/ToggleSwitch";
import { useFilePicker } from "../../shared/hooks/useFilePicker";
import { useSimulatedLoading } from "../../shared/hooks/useSimulatedLoading";
import { useToast } from "../../shared/hooks/useToast";
import { useToggle } from "../../shared/hooks/useToggle";
import { KnowledgeTable } from "./components/KnowledgeTable/KnowledgeTable";
import "./styles/KnowledgePage.css";
import { useKnowledgeFilters } from "./hooks/useKnowledgeFilters";

export const KnowledgePage = () => {
  const readBeforeAnswering = useToggle(true);
  const { kindOptions, selectedKind, searchText, visibleDocuments, setSelectedKind, setSearchText } = useKnowledgeFilters();
  const isLoading = useSimulatedLoading();
  const { showToast } = useToast();
  const showUploadedFiles = useCallback(
    (fileNames: string[]) => {
      showToast({ tone: "success", title: fileNames.length === 1 ? "Document added" : `${fileNames.length} documents added`, description: `${fileNames.join(", ")}. Agents read them from the next run.` });
    },
    [showToast],
  );
  const uploadDocuments = useFilePicker(showUploadedFiles);

  return (
    <PageFrame
      title="Knowledge"
      iconName="book"
      description="The rule books, rate sheets and past quotes that agents read before they answer."
      actions={
        <Button variant="solid" onClick={uploadDocuments}>
          <StudioIcon name="upload" />
          Upload documents
        </Button>
      }
    >
      <div className="knowledge-page">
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
      <KnowledgeTable documents={visibleDocuments} isLoading={isLoading} />
      </div>
    </PageFrame>
  );
};
