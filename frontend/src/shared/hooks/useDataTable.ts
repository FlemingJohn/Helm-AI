import { useMemo, useState } from "react";
import type { DataTableColumn, DataTableSort } from "../interfaces/dataTable";

const compareRows = <RowType,>(column: DataTableColumn<RowType>, first: RowType, second: RowType): number => {
  if (!column.sortValue) {
    return 0;
  }
  const firstValue = column.sortValue(first);
  const secondValue = column.sortValue(second);
  if (typeof firstValue === "number" && typeof secondValue === "number") {
    return firstValue - secondValue;
  }
  return String(firstValue).localeCompare(String(secondValue));
};

export const useDataTable = <RowType,>(rows: RowType[], columns: DataTableColumn<RowType>[], initialPageSize: number) => {
  const [sort, setSort] = useState<DataTableSort>();
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [pageIndex, setPageIndex] = useState(0);

  const sortedRows = useMemo(() => {
    const sortColumn = columns.find((column) => column.id === sort?.columnId);
    if (!sort || !sortColumn) {
      return rows;
    }
    const ascendingRows = rows.toSorted((first, second) => compareRows(sortColumn, first, second));
    return sort.direction === "ascending" ? ascendingRows : ascendingRows.toReversed();
  }, [rows, columns, sort]);

  const lastPageIndex = Math.max(0, Math.ceil(sortedRows.length / pageSize) - 1);
  const currentPageIndex = Math.min(pageIndex, lastPageIndex);
  const pageStart = currentPageIndex * pageSize;
  const pageRows = sortedRows.slice(pageStart, pageStart + pageSize);

  const toggleSort = (columnId: string) => {
    if (sort?.columnId !== columnId) {
      setSort({ columnId, direction: "ascending" });
      return;
    }
    if (sort.direction === "ascending") {
      setSort({ columnId, direction: "descending" });
      return;
    }
    setSort(undefined);
  };

  const changePageSize = (newPageSize: number) => {
    setPageSize(newPageSize);
    setPageIndex(0);
  };

  return {
    sort,
    pageRows,
    pageSize,
    firstRowNumber: sortedRows.length === 0 ? 0 : pageStart + 1,
    lastRowNumber: pageStart + pageRows.length,
    totalRowCount: sortedRows.length,
    canGoBack: currentPageIndex > 0,
    canGoForward: currentPageIndex < lastPageIndex,
    toggleSort,
    changePageSize,
    goToPreviousPage: () => setPageIndex(Math.max(0, currentPageIndex - 1)),
    goToNextPage: () => setPageIndex(Math.min(lastPageIndex, currentPageIndex + 1)),
  };
};
