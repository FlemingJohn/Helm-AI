import { useMemo, useState } from "react";
import { tenders } from "../../../shared/mock-data/tenders";
import type { TenderStatusFilter, TenderStatusOption } from "../interfaces/tenderScout";

const statusOptions: TenderStatusOption[] = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "shortlisted", label: "Shortlisted" },
  { value: "bidding", label: "Bidding" },
  { value: "dropped", label: "Dropped" },
];

export const useTenderFilters = () => {
  const [selectedStatus, setSelectedStatus] = useState<TenderStatusFilter>("all");
  const [searchText, setSearchText] = useState("");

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

  return {
    statusOptions,
    selectedStatus,
    searchText,
    visibleTenders,
    setSelectedStatus,
    setSearchText,
  };
};
