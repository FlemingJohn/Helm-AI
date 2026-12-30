import { Card } from "../../../../shared/components/Card/Card";
import type { LineItemsTableProps } from "../../interfaces/quotation";
import { LineItemRow } from "./LineItemRow";
import "../../styles/LineItemsTable.css";

export const LineItemsTable = ({ pricedLineItems }: LineItemsTableProps) => (
  <Card eyebrow="Line items" title="Material and labour">
    <div className="line-items-table-scroll">
      <table className="line-items-table">
        <thead>
          <tr>
            <th>Work item</th>
            <th>Quantity</th>
            <th>Material</th>
            <th>Labour</th>
            <th>Line total</th>
          </tr>
        </thead>
        <tbody>
          {pricedLineItems.map((pricedLineItem) => (
            <LineItemRow key={pricedLineItem.id} pricedLineItem={pricedLineItem} />
          ))}
        </tbody>
      </table>
    </div>
  </Card>
);
