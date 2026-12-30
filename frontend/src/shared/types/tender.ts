export type TenderStatus = "new" | "shortlisted" | "bidding" | "dropped";

export type TenderCategory = "design" | "survey" | "supply" | "repair";

export interface TenderFitReason {
  label: string;
  isPositive: boolean;
}

export interface Tender {
  id: string;
  title: string;
  buyer: string;
  portalName: string;
  portalShortName: string;
  category: TenderCategory;
  estimatedValueInRupees: number;
  publishedOn: string;
  closesOn: string;
  fitScore: number;
  fitReasons: TenderFitReason[];
  requiredDocuments: string[];
  readyDocumentCount: number;
  status: TenderStatus;
}
