import { useMemo, useState } from "react";
import { tenders } from "../../../shared/mock-data/tenders";
import type { TenderStatusFilter, TenderStatusOption } from "../interfaces/tenderScout";

const statusLabels: Record<TenderStatusFilter, string> = {
  all: "All",
  new: "New",
  shortlisted: "Shortlisted",
  bidding: "Bidding",
  dropped: "Dropped",
};

const statusOrder: TenderStatusFilter[] = ["all", "new", "shortlisted", "bidding", "dropped"];

const countTenders = (status: TenderStatusFilter): number => {
  if (status === "all") {
    return tenders.length;
  }
  return tenders.filter((tender) => tender.status === status).length;
};

const statusOptions: TenderStatusOption[] = statusOrder.map((status) => ({
  value: status,
  label: statusLabels[status],
  count: countTenders(status),
}));

export const useTenderFilters = () => {
  const [selectedStatus, setSelectedStatus] = useState<TenderStatusFilter>("all");
  const [searchText, setSearchText] = useState("");
  const [selectedTenderId, setSelectedTenderId] = useState("");

  const visibleTenders = useMemo(() => {
    const normalisedSearch = searchText.trim().toLowerCase();

    const matchingTenders = tenders.filter((tender) => {
      const matchesStatus = selectedStatus === "all" || tender.status === selectedStatus;
      const searchableText = `${tender.title} ${tender.buyer}`.toLowerCase();
      const matchesSearch = normalisedSearch.length === 0 || searchableText.includes(normalisedSearch);
      return matchesStatus && matchesSearch;
    });

    return matchingTenders.toSorted((first, second) => second.fitScore - first.fitScore);
  }, [selectedStatus, searchText]);

  const selectedTender = tenders.find((tender) => tender.id === selectedTenderId);

  const closeTender = () => {
    setSelectedTenderId("");
  };

  return {
    statusOptions,
    selectedStatus,
    searchText,
    visibleTenders,
    selectedTender,
    selectedTenderId,
    setSelectedStatus,
    setSearchText,
    setSelectedTenderId,
    closeTender,
  };
};
