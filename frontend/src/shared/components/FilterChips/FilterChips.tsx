import type { FilterChipsProps } from "../../interfaces/pageFrame";
import "../../styles/FilterChips.css";

export const FilterChips = <ValueType extends string>({ label, options, selectedValue, onSelect }: FilterChipsProps<ValueType>) => (
  <div className="filter-chips" role="group" aria-label={label}>
    {options.map((option) => {
      const isSelected = option.value === selectedValue;
      return (
        <button
          key={option.value}
          type="button"
          aria-pressed={isSelected}
          className={isSelected ? "filter-chip filter-chip-selected" : "filter-chip"}
          onClick={() => onSelect(option.value)}
        >
          {option.label}
          {option.count === undefined ? null : <span className="filter-chip-count">{option.count}</span>}
        </button>
      );
    })}
  </div>
);
