import { formatRupees } from "../../../../shared/formatters/formatRupees";
import type { LineItemRowProps } from "../../interfaces/quotation";

export const LineItemRow = ({ pricedLineItem }: LineItemRowProps) => (
  <tr className="line-item-row">
    <td>
      <p className="line-item-row-description">{pricedLineItem.description}</p>
      <p className="line-item-row-material">{pricedLineItem.materialName}</p>
    </td>
    <td className="line-item-row-number">
      {pricedLineItem.quantity} {pricedLineItem.unit}
    </td>
    <td className="line-item-row-number">{formatRupees(pricedLineItem.materialCostInRupees)}</td>
    <td className="line-item-row-number">
      {formatRupees(pricedLineItem.labourCostInRupees)}
      <span className="line-item-row-hours">{pricedLineItem.labourHours} hours</span>
    </td>
    <td className="line-item-row-number line-item-row-total">{formatRupees(pricedLineItem.lineTotalInRupees)}</td>
  </tr>
);
