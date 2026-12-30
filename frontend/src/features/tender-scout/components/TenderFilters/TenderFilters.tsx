import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { TenderFiltersProps } from "../../interfaces/tenderScout";
import "../../styles/TenderFilters.css";

export const TenderFilters = ({
  statusOptions,
  selectedStatus,
  searchText,
  onStatusChange,
  onSearchTextChange,
}: TenderFiltersProps) => (
  <div className="tender-filters">
    <div className="tender-filters-tabs" role="tablist">
      {statusOptions.map((statusOption) => {
        const isSelected = statusOption.value === selectedStatus;
        return (
          <button
            key={statusOption.value}
            type="button"
            role="tab"
            aria-selected={isSelected}
            className={isSelected ? "tender-filters-tab tender-filters-tab-selected" : "tender-filters-tab"}
            onClick={() => onStatusChange(statusOption.value)}
          >
            {statusOption.label}
          </button>
        );
      })}
    </div>
    <label className="tender-filters-search">
      <StudioIcon name="search" size={15} />
      <input
        type="search"
        value={searchText}
        onChange={(event) => onSearchTextChange(event.target.value)}
        placeholder="Search by title or buyer"
        aria-label="Search tenders"
      />
    </label>
  </div>
);
