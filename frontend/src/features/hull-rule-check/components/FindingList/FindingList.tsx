import { SegmentedTabs } from "../../../../shared/components/SegmentedTabs/SegmentedTabs";
import type { FilterChipOption } from "../../../../shared/interfaces/pageFrame";
import type { FindingListProps, FindingView } from "../../interfaces/hullRuleCheck";
import { FindingCard } from "./FindingCard";
import "../../styles/FindingList.css";

const findingViewOptions: FilterChipOption<FindingView>[] = [
  { value: "all", label: "All findings" },
  { value: "failing", label: "Failing only" },
];

export const FindingList = ({ findings, findingView, onFindingViewChange }: FindingListProps) => (
  <section className="finding-list">
    <header className="finding-list-header">
      <h2 className="finding-list-title">Findings</h2>
      <SegmentedTabs label="Finding view" options={findingViewOptions} selectedValue={findingView} onSelect={onFindingViewChange} />
    </header>
    <div className="finding-list-items">
      {findings.map((finding) => (
        <FindingCard key={finding.id} finding={finding} />
      ))}
    </div>
  </section>
);
