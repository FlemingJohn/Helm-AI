import type { DataTableProps } from "../../interfaces/dataTable";
import "../../styles/DataTable.css";

export const DataTable = <RowType,>({ label, columns, rows, getRowId, selectedRowId, onRowClick, emptyMessage }: DataTableProps<RowType>) => {
  const isClickable = onRowClick !== undefined;

  return (
    <div className="data-table-frame">
      <table className="data-table" aria-label={label}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.id} className="data-table-header">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const rowId = getRowId(row);
            const rowClassNames = ["data-table-row", isClickable ? "data-table-row-clickable" : "", rowId === selectedRowId ? "data-table-row-selected" : ""]
              .filter(Boolean)
              .join(" ");
            return (
              <tr key={rowId} className={rowClassNames} onClick={isClickable ? () => onRowClick(row) : undefined}>
                {columns.map((column) => (
                  <td key={column.id} className={`data-table-cell data-table-cell-${column.cellKind ?? "text"}`}>
                    {column.renderCell(row)}
                  </td>
                ))}
              </tr>
            );
          })}
          {rows.length === 0 && emptyMessage ? (
            <tr>
              <td className="data-table-empty" colSpan={columns.length}>
                {emptyMessage}
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
};
