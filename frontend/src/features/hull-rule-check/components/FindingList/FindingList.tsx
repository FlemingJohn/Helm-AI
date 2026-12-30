import { Disclosure } from "../../../../shared/components/Disclosure/Disclosure";
import { FilterChips } from "../../../../shared/components/FilterChips/FilterChips";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { Tag } from "../../../../shared/components/Tag/Tag";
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
}: FindingListProps) => (
  <section className="finding-list">
    <SectionHeading
      title="Findings"
      iconName="alert"
      iconTone="negative"
      action={<FilterChips label="Filter findings by severity" options={filterOptions} selectedValue={selectedFilter} onSelect={onFilterChange} />}
    />
    <Disclosure isOpenByDefault summary={<span className="finding-list-group finding-list-group-failing">Failing <Tag label={String(failingFindings.length)} tone="negative" /></span>}>
      <FindingTable label="Failing findings" findings={failingFindings} selectedFindingId={selectedFindingId} onSelectFinding={onSelectFinding} />
    </Disclosure>
    <Disclosure summary={<span className="finding-list-group finding-list-group-passing">Passing <Tag label={String(passingFindings.length)} tone="positive" /></span>}>
      <FindingTable label="Passing findings" findings={passingFindings} selectedFindingId={selectedFindingId} onSelectFinding={onSelectFinding} />
    </Disclosure>
  </section>
);
