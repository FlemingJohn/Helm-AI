import type { SegmentedTabsProps } from "../../interfaces/pageFrame";
import "../../styles/SegmentedTabs.css";

export const SegmentedTabs = <ValueType extends string>({ label, isStretched = false, options, selectedValue, onSelect }: SegmentedTabsProps<ValueType>) => (
  <div className={isStretched ? "segmented-tabs segmented-tabs-stretched" : "segmented-tabs"} role="tablist" aria-label={label}>
    {options.map((option) => {
      const isSelected = option.value === selectedValue;
      return (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={isSelected}
          className={isSelected ? "segmented-tab segmented-tab-selected" : "segmented-tab"}
          onClick={() => onSelect(option.value)}
        >
          {option.label}
          {option.count === undefined ? null : <span className="segmented-tab-count">{option.count}</span>}
        </button>
      );
    })}
  </div>
);
