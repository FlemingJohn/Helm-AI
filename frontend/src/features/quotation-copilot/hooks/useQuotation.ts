import { useMemo, useState } from "react";
import { materialPriceSheet, quotations } from "../../../shared/mock-data/quotations";
import { vessels } from "../../../shared/mock-data/vessels";
import type { ApprovalStatus } from "../../../shared/types/approval";
import type { Quotation } from "../../../shared/types/quotation";
import type { LineItemTotals, PricedLineItem } from "../interfaces/quotation";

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

const addUpLineItems = (pricedLineItems: PricedLineItem[]): LineItemTotals => {
  let materialInRupees = 0;
  let labourInRupees = 0;
  let labourHours = 0;
  pricedLineItems.forEach((pricedLineItem) => {
    materialInRupees += pricedLineItem.materialCostInRupees;
    labourInRupees += pricedLineItem.labourCostInRupees;
    labourHours += pricedLineItem.labourHours;
  });
  return { materialInRupees, labourInRupees, labourHours, subtotalInRupees: materialInRupees + labourInRupees };
};

export const useQuotation = (quotationId: string) => {
  const quotation = quotations.find((candidate) => candidate.id === quotationId) ?? quotations[0];
  const [marginPercent, setMarginPercent] = useState(quotation?.marginPercent ?? 15);
  const [status, setStatus] = useState<ApprovalStatus>(quotation?.status ?? "draft");

  const pricedLineItems = useMemo(() => (quotation ? priceLineItems(quotation) : []), [quotation]);
  const lineItemTotals = useMemo(() => addUpLineItems(pricedLineItems), [pricedLineItems]);

  const subtotalInRupees = lineItemTotals.subtotalInRupees;
  const marginInRupees = Math.round((subtotalInRupees * marginPercent) / 100);
  const totalInRupees = subtotalInRupees + marginInRupees;
  const vessel = vessels.find((candidate) => candidate.id === quotation?.vesselId);

  return {
    quotation,
    status,
    vessel,
    priceSheet: materialPriceSheet,
    pricedLineItems,
    lineItemTotals,
    subtotalInRupees,
    marginPercent,
    marginInRupees,
    totalInRupees,
    setMarginPercent,
    sendForApproval: () => setStatus("waiting_for_approval"),
  };
};
