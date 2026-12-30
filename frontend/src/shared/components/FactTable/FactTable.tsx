import type { DataTableColumn } from "../../interfaces/dataTable";
import type { FactTableProps } from "../../interfaces/factTable";
import type { DetailItem } from "../../interfaces/layout";
import { DataTable } from "../DataTable/DataTable";

const factColumns: DataTableColumn<DetailItem>[] = [
  { id: "term", header: "Detail", cellKind: "term", renderCell: (item) => item.term },
  { id: "value", header: "Value", cellKind: "wrap", renderCell: (item) => item.value },
];

export const FactTable = ({ label, items }: FactTableProps) => (
  <DataTable label={label} columns={factColumns} rows={items} getRowId={(item) => item.term} isPaginated={false} isHeaderHidden />
);
