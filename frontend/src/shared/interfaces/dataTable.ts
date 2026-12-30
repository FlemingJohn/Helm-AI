import type { ReactNode } from "react";

export type DataTableCellKind = "text" | "muted" | "number";

export interface DataTableColumn<RowType> {
  id: string;
  header: string;
  cellKind?: DataTableCellKind;
  renderCell: (row: RowType) => ReactNode;
}

export interface DataTableProps<RowType> {
  label: string;
  columns: DataTableColumn<RowType>[];
  rows: RowType[];
  getRowId: (row: RowType) => string;
  selectedRowId?: string;
  onRowClick?: (row: RowType) => void;
  emptyMessage?: string;
}
