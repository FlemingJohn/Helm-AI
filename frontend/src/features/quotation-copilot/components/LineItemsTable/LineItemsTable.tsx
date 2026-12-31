import { Card } from "../../../../shared/components/Card/Card";
import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { StatField } from "../../../../shared/components/StatField/StatField";
import { Tag } from "../../../../shared/components/Tag/Tag";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { LineItemsTableProps, PricedLineItem } from "../../interfaces/quotation";
import "../../styles/LineItemsTable.css";

const lineItemColumns: DataTableColumn<PricedLineItem>[] = [
  {
    id: "work-item",
    header: "Work item",
    sortValue: (lineItem) => lineItem.description,
    renderCell: (lineItem) => (
      <span className="line-item-work">
        <IconTile iconName="cube" tone="action" size="small" isTinted />
        <span>
          <span className="line-item-description">{lineItem.description}</span>
          <span className="line-item-material">{lineItem.materialName}</span>
        </span>
      </span>
    ),
  },
  { id: "quantity", header: "Quantity", cellKind: "number", renderCell: (lineItem) => `${lineItem.quantity} ${lineItem.unit}` },
  { id: "material", header: "Material", cellKind: "number", sortValue: (lineItem) => lineItem.materialCostInRupees, renderCell: (lineItem) => formatRupees(lineItem.materialCostInRupees) },
  {
    id: "labour",
    header: "Labour",
    cellKind: "number",
    sortValue: (lineItem) => lineItem.labourCostInRupees,
    renderCell: (lineItem) => (
      <>
        {formatRupees(lineItem.labourCostInRupees)}
        <span className="line-item-hours">{lineItem.labourHours} hours</span>
      </>
    ),
  },
  { id: "total", header: "Line total", cellKind: "number", sortValue: (lineItem) => lineItem.lineTotalInRupees, renderCell: (lineItem) => formatRupees(lineItem.lineTotalInRupees) },
];

const lineItemPageSizes = [8, 16, 32];

export const LineItemsTable = ({ pricedLineItems, totals, isLoading }: LineItemsTableProps) => (
  <Card eyebrow="Line items" title="Material and labour" iconName="layers" iconTone="action" action={<Tag label="Priced from the rate sheet" iconName="sheet" />}>
    <DataTable label="Line items" columns={lineItemColumns} rows={pricedLineItems} getRowId={(lineItem) => lineItem.id} initialPageSize={8} pageSizeOptions={lineItemPageSizes} isLoading={isLoading} />
    <div className="line-items-totals">
      <StatField iconName="cube" isMono label="Material" value={formatRupees(totals.materialInRupees)} />
      <StatField iconName="users" isMono label="Labour" value={formatRupees(totals.labourInRupees)} />
      <StatField iconName="clock" isMono label="Labour hours" value={`${totals.labourHours} hours`} />
      <StatField iconName="chart" isMono label="Subtotal" value={formatRupees(totals.subtotalInRupees)} />
    </div>
  </Card>
);
