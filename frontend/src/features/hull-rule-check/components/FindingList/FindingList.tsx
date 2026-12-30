import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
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
    <SectionHeading
      title="Findings"
      action={<SegmentedTabs label="Finding view" options={findingViewOptions} selectedValue={findingView} onSelect={onFindingViewChange} />}
    />
    <div className="finding-list-items">
      {findings.map((finding) => (
        <FindingCard key={finding.id} finding={finding} />
      ))}
    </div>
  </section>
);
