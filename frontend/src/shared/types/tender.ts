export type TenderStatus = "new" | "shortlisted" | "bidding" | "dropped";

export interface TenderFitReason {
  label: string;
  isPositive: boolean;
}

export interface Tender {
  id: string;
  title: string;
  buyer: string;
  portalName: string;
  estimatedValueInRupees: number;
  publishedOn: string;
  closesOn: string;
  fitScore: number;
  fitReasons: TenderFitReason[];
  requiredDocuments: string[];
  status: TenderStatus;
}
