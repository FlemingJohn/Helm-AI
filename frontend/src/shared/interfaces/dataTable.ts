import type { ReactNode } from "react";
import type { StatusTone } from "./statusBadge";

export type DataTableCellKind = "text" | "muted" | "number";

export type DataTableSortDirection = "ascending" | "descending";

export type DataTableSortValue = string | number;

export interface DataTableColumn<RowType> {
  id: string;
  header: string;
  cellKind?: DataTableCellKind;
  renderCell: (row: RowType) => ReactNode;
  sortValue?: (row: RowType) => DataTableSortValue;
}

export interface DataTableProps<RowType> {
  label: string;
  columns: DataTableColumn<RowType>[];
  rows: RowType[];
  getRowId: (row: RowType) => string;
  selectedRowId?: string;
  onRowClick?: (row: RowType) => void;
  getRowTone?: (row: RowType) => StatusTone;
  emptyMessage?: string;
  isLoading?: boolean;
  isPaginated?: boolean;
  initialPageSize?: number;
  pageSizeOptions?: number[];
}

export interface DataTableSort {
  columnId: string;
  direction: DataTableSortDirection;
}

export interface DataTableFooterProps {
  firstRowNumber: number;
  lastRowNumber: number;
  totalRowCount: number;
  pageSize: number;
  pageSizeOptions: number[];
  canGoBack: boolean;
  canGoForward: boolean;
  onPageSizeChange: (pageSize: number) => void;
  onPrevious: () => void;
  onNext: () => void;
}

export interface DataTableHeaderCellProps<RowType> {
  column: DataTableColumn<RowType>;
  sort: DataTableSort | undefined;
  onSort: (columnId: string) => void;
}
