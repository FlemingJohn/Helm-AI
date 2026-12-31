import type { ChangeEvent } from "react";
import type { PaginationProps } from "../../interfaces/pagination";
import { IconButton } from "../IconButton/IconButton";
import "../../styles/Pagination.css";

export const Pagination = ({
  unitLabel,
  firstNumber,
  lastNumber,
  totalCount,
  pageSize,
  pageSizeOptions,
  canGoBack,
  canGoForward,
  onPageSizeChange,
  onPrevious,
  onNext,
}: PaginationProps) => {
  const handlePageSizeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onPageSizeChange(Number(event.target.value));
  };

  return (
    <nav className="pagination" aria-label={`${unitLabel} pages`}>
      <span>
        {firstNumber}–{lastNumber} of {totalCount}
      </span>
      <div className="pagination-controls">
        <label className="pagination-page-size">
          {unitLabel} per page
          <select value={pageSize} onChange={handlePageSizeChange}>
            {pageSizeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <IconButton iconName="arrow-left" label="Previous page" iconSize={14} isDisabled={!canGoBack} onClick={onPrevious} />
        <IconButton iconName="arrow-right" label="Next page" iconSize={14} isDisabled={!canGoForward} onClick={onNext} />
      </div>
    </nav>
  );
};
