import { Disclosure } from "../../../../shared/components/Disclosure/Disclosure";
import { FilterChips } from "../../../../shared/components/FilterChips/FilterChips";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import type { FindingListProps } from "../../interfaces/hullRuleCheck";
import { FindingTable } from "./FindingTable";
import "../../styles/FindingList.css";

export const FindingList = ({
  failingFindings,
  passingFindings,
  filterOptions,
  selectedFilter,
  selectedFindingId,
  onFilterChange,
  onSelectFinding,
  isLoading,
}: FindingListProps) => (
  <section className="finding-list">
    <SectionHeading
      title="Findings"
      iconName="alert"
      iconTone="negative"
      action={<FilterChips label="Filter findings by severity" options={filterOptions} selectedValue={selectedFilter} onSelect={onFilterChange} />}
    />
    <Disclosure isOpenByDefault summary={<span className="finding-list-group finding-list-group-failing"><StudioIcon name="alert" size={14} />Failing ({failingFindings.length})</span>}>
      <FindingTable isLoading={isLoading} label="Failing findings" findings={failingFindings} selectedFindingId={selectedFindingId} onSelectFinding={onSelectFinding} />
    </Disclosure>
    <Disclosure summary={<span className="finding-list-group finding-list-group-passing"><StudioIcon name="check" size={14} />Passing ({passingFindings.length})</span>}>
      <FindingTable isLoading={isLoading} label="Passing findings" findings={passingFindings} selectedFindingId={selectedFindingId} onSelectFinding={onSelectFinding} />
    </Disclosure>
  </section>
);
