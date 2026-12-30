import type { DataTableHeaderCellProps } from "../../interfaces/dataTable";
import { StudioIcon } from "../Icons/StudioIcon";

export const DataTableHeaderCell = <RowType,>({ column, sort, onSort }: DataTableHeaderCellProps<RowType>) => {
  if (!column.sortValue) {
    return <th className="data-table-header">{column.header}</th>;
  }

  const isSorted = sort?.columnId === column.id;
  const ariaSort = isSorted ? sort.direction : "none";
  const sortClassName = isSorted ? `data-table-sort data-table-sort-${sort.direction}` : "data-table-sort";

  return (
    <th className="data-table-header" aria-sort={ariaSort}>
      <button type="button" className={sortClassName} onClick={() => onSort(column.id)}>
        {column.header}
        <StudioIcon name="chevron-down" size={12} />
      </button>
    </th>
  );
};
