import type { StatusTone } from "../interfaces/statusBadge";
import type { TenderStatus } from "../types/tender";

const tenderStatusLabels: Record<TenderStatus, string> = {
  new: "New",
  shortlisted: "Shortlisted",
  bidding: "Bidding",
  dropped: "Dropped",
};

const tenderStatusTones: Record<TenderStatus, StatusTone> = {
  new: "signal",
  shortlisted: "positive",
  bidding: "warning",
  dropped: "neutral",
};

export const getTenderStatusLabel = (status: TenderStatus): string => tenderStatusLabels[status];

export const getTenderStatusTone = (status: TenderStatus): StatusTone => tenderStatusTones[status];
