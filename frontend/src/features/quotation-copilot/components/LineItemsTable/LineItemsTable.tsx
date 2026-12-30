import { Card } from "../../../../shared/components/Card/Card";
import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { LineItemsTableProps, PricedLineItem } from "../../interfaces/quotation";
import "../../styles/LineItemsTable.css";

const lineItemColumns: DataTableColumn<PricedLineItem>[] = [
  {
    id: "work-item",
    header: "Work item",
    renderCell: (lineItem) => (
      <>
        <p className="line-item-description">{lineItem.description}</p>
        <p className="line-item-material">{lineItem.materialName}</p>
      </>
    ),
  },
  { id: "quantity", header: "Quantity", cellKind: "number", renderCell: (lineItem) => `${lineItem.quantity} ${lineItem.unit}` },
  { id: "material", header: "Material", cellKind: "number", renderCell: (lineItem) => formatRupees(lineItem.materialCostInRupees) },
  {
    id: "labour",
    header: "Labour",
    cellKind: "number",
    renderCell: (lineItem) => (
      <>
        {formatRupees(lineItem.labourCostInRupees)}
        <span className="line-item-hours">{lineItem.labourHours} hours</span>
      </>
    ),
  },
  { id: "total", header: "Line total", cellKind: "number", renderCell: (lineItem) => formatRupees(lineItem.lineTotalInRupees) },
];

export const LineItemsTable = ({ pricedLineItems }: LineItemsTableProps) => (
  <Card eyebrow="Line items" title="Material and labour">
    <DataTable label="Line items" columns={lineItemColumns} rows={pricedLineItems} getRowId={(lineItem) => lineItem.id} />
  </Card>
);
