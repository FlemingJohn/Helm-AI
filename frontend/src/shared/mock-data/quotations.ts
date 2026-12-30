import type { MaterialPriceSheet, Quotation } from "../types/quotation";

export const materialPriceSheet: MaterialPriceSheet = {
  id: "sheet-1",
  fileName: "material-rates-december.xlsx",
  uploadedBy: "Estimation team",
  uploadedOn: "2026-12-20",
  rowCount: 148,
};

export const quotations: Quotation[] = [
  {
    id: "quotation-1",
    quotationNumber: "Q-2026-014",
    clientName: "Coastal Authority (sample)",
    vesselId: "vessel-1",
    scopeSummary: "Hull plate renewal and repaint",
    lineItems: [
      { id: "line-1", description: "Renew bottom shell plates", materialName: "Marine steel plate, Grade A 8 mm", quantity: 6, unit: "tonne", unitRateInRupees: 78000, labourHours: 320, labourRateInRupees: 650 },
      { id: "line-2", description: "Blast and repaint hull", materialName: "Epoxy paint system, 3 coat", quantity: 900, unit: "litre", unitRateInRupees: 950, labourHours: 180, labourRateInRupees: 650 },
      { id: "line-3", description: "Replace sacrificial anodes", materialName: "Zinc anode, 6 kg", quantity: 24, unit: "piece", unitRateInRupees: 4200, labourHours: 16, labourRateInRupees: 650 },
    ],
    marginPercent: 18,
    status: "waiting_for_approval",
    approver: "Commercial Head (sample)",
    version: 2,
    updatedOn: "2026-12-29",
    priceSheetId: "sheet-1",
    enquiry: {
      senderName: "Procurement desk, Coastal Authority (sample)",
      subject: "RFQ: hull plate renewal and repaint, patrol boat 32 m",
      receivedOn: "2026-12-27",
      attachmentNames: ["repair-list.pdf", "hull-survey-photos.zip"],
      excerpt: "Please quote for renewal of bottom shell plates, full blast and repaint, and replacement of anodes during the January dry-dock.",
    },
  },
];
