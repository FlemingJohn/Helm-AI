import type { KeyboardEvent } from "react";
import { useDataTable } from "../../hooks/useDataTable";
import type { DataTableProps } from "../../interfaces/dataTable";
import { Skeleton } from "../Skeleton/Skeleton";
import { DataTableFooter } from "./DataTableFooter";
import { DataTableHeaderCell } from "./DataTableHeaderCell";
import "../../styles/DataTable.css";

const defaultPageSizeOptions = [5, 10, 20];

export const DataTable = <RowType,>({
  label,
  columns,
  rows,
  getRowId,
  selectedRowId,
  onRowClick,
  emptyMessage,
  isLoading = false,
  isPaginated = true,
  isHeaderHidden = false,
  initialPageSize = 10,
  pageSizeOptions = defaultPageSizeOptions,
}: DataTableProps<RowType>) => {
  const table = useDataTable(rows, columns, isPaginated ? initialPageSize : Math.max(rows.length, 1));
  const isClickable = onRowClick !== undefined;
  const smallestPageSize = pageSizeOptions[0] ?? initialPageSize;
  const hasMoreThanOnePage = rows.length > smallestPageSize;
  const loadingRowNumbers = Array.from({ length: Math.min(table.pageSize, 4) }, (_, index) => index);

  const handleRowKeyDown = (event: KeyboardEvent<HTMLTableRowElement>, row: RowType) => {
    if (onRowClick && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      onRowClick(row);
    }
  };

  return (
    <div className="data-table-frame">
      <div className="data-table-scroll">
        <table className={isHeaderHidden ? "data-table" : "data-table data-table-headed"} aria-label={label} aria-busy={isLoading}>
          {isHeaderHidden ? null : (
            <thead>
              <tr>
                {columns.map((column) => (
                  <DataTableHeaderCell key={column.id} column={column} sort={table.sort} onSort={table.toggleSort} />
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {isLoading
              ? loadingRowNumbers.map((rowNumber) => (
                  <tr key={rowNumber} className="data-table-row">
                    {columns.map((column) => (
                      <td key={column.id} className="data-table-cell">
                        <Skeleton shape="line" />
                      </td>
                    ))}
                  </tr>
                ))
              : table.pageRows.map((row) => {
                  const rowId = getRowId(row);
                  const rowClassNames = ["data-table-row", isClickable ? "data-table-row-clickable" : "", rowId === selectedRowId ? "data-table-row-selected" : ""]
                    .filter(Boolean)
                    .join(" ");
                  return (
                    <tr
                      key={rowId}
                      className={rowClassNames}
                      tabIndex={isClickable ? 0 : undefined}
                      aria-selected={isClickable ? rowId === selectedRowId : undefined}
                      onClick={isClickable ? () => onRowClick(row) : undefined}
                      onKeyDown={isClickable ? (event) => handleRowKeyDown(event, row) : undefined}
                    >
                      {columns.map((column) => (
                        <td key={column.id} className={`data-table-cell data-table-cell-${column.cellKind ?? "text"}`}>
                          {column.renderCell(row)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
            {!isLoading && rows.length === 0 && emptyMessage ? (
              <tr>
                <td className="data-table-empty" colSpan={columns.length}>
                  {emptyMessage}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      {isPaginated && !isLoading && hasMoreThanOnePage ? (
        <DataTableFooter
          firstRowNumber={table.firstRowNumber}
          lastRowNumber={table.lastRowNumber}
          totalRowCount={table.totalRowCount}
          pageSize={table.pageSize}
          pageSizeOptions={pageSizeOptions}
          canGoBack={table.canGoBack}
          canGoForward={table.canGoForward}
          onPageSizeChange={table.changePageSize}
          onPrevious={table.goToPreviousPage}
          onNext={table.goToNextPage}
        />
      ) : null}
    </div>
  );
};
