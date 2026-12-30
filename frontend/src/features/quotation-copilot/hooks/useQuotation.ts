import { useMemo, useState } from "react";
import { materialPriceSheet, quotations } from "../../../shared/mock-data/quotations";
import { vessels } from "../../../shared/mock-data/vessels";
import type { Quotation } from "../../../shared/types/quotation";
import type { PricedLineItem } from "../interfaces/quotation";

const priceLineItems = (quotation: Quotation): PricedLineItem[] =>
  quotation.lineItems.map((lineItem) => {
    const materialCostInRupees = lineItem.quantity * lineItem.unitRateInRupees;
    const labourCostInRupees = lineItem.labourHours * lineItem.labourRateInRupees;
    return {
      ...lineItem,
      materialCostInRupees,
      labourCostInRupees,
      lineTotalInRupees: materialCostInRupees + labourCostInRupees,
    };
  });

export const useQuotation = (quotationId: string) => {
  const quotation = quotations.find((candidate) => candidate.id === quotationId) ?? quotations[0];
  const [marginPercent, setMarginPercent] = useState(quotation?.marginPercent ?? 15);

  const pricedLineItems = useMemo(() => (quotation ? priceLineItems(quotation) : []), [quotation]);

  const subtotalInRupees = useMemo(
    () => pricedLineItems.reduce((total, pricedLineItem) => total + pricedLineItem.lineTotalInRupees, 0),
    [pricedLineItems],
  );

  const marginInRupees = Math.round((subtotalInRupees * marginPercent) / 100);
  const totalInRupees = subtotalInRupees + marginInRupees;
  const vessel = vessels.find((candidate) => candidate.id === quotation?.vesselId);

  return {
    quotation,
    vessel,
    priceSheet: materialPriceSheet,
    pricedLineItems,
    subtotalInRupees,
    marginPercent,
    marginInRupees,
    totalInRupees,
    setMarginPercent,
  };
};
