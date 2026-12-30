import type { ChangeEvent } from "react";
import type { DataTableFooterProps } from "../../interfaces/dataTable";
import { IconButton } from "../IconButton/IconButton";

export const DataTableFooter = ({
  firstRowNumber,
  lastRowNumber,
  totalRowCount,
  pageSize,
  pageSizeOptions,
  canGoBack,
  canGoForward,
  onPageSizeChange,
  onPrevious,
  onNext,
}: DataTableFooterProps) => {
  const handlePageSizeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onPageSizeChange(Number(event.target.value));
  };

  return (
    <footer className="data-table-footer">
      <span>
        {firstRowNumber}–{lastRowNumber} of {totalRowCount}
      </span>
      <div className="data-table-pager">
        <label className="data-table-page-size">
          Rows per page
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
    </footer>
  );
};
