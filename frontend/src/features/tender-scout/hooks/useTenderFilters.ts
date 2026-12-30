import { useMemo, useState } from "react";
import { tenders as startingTenders } from "../../../shared/mock-data/tenders";
import type { Tender, TenderStatus } from "../../../shared/types/tender";
import type { TenderStatusFilter, TenderStatusOption } from "../interfaces/tenderScout";

const statusLabels: Record<TenderStatusFilter, string> = {
  all: "All",
  new: "New",
  shortlisted: "Shortlisted",
  bidding: "Bidding",
  dropped: "Dropped",
};

const statusOrder: TenderStatusFilter[] = ["all", "new", "shortlisted", "bidding", "dropped"];

export const useTenderFilters = () => {
  const [tenders, setTenders] = useState<Tender[]>(startingTenders);
  const [selectedStatus, setSelectedStatus] = useState<TenderStatusFilter>("all");
  const [searchText, setSearchText] = useState("");
  const [selectedTenderId, setSelectedTenderId] = useState("");

  const statusOptions: TenderStatusOption[] = useMemo(
    () =>
      statusOrder.map((status) => ({
        value: status,
        label: statusLabels[status],
        count: status === "all" ? tenders.length : tenders.filter((tender) => tender.status === status).length,
      })),
    [tenders],
  );

  const visibleTenders = useMemo(() => {
    const normalisedSearch = searchText.trim().toLowerCase();
    const matchingTenders = tenders.filter((tender) => {
      const matchesStatus = selectedStatus === "all" || tender.status === selectedStatus;
      const searchableText = `${tender.title} ${tender.buyer}`.toLowerCase();
      return matchesStatus && searchableText.includes(normalisedSearch);
    });
    return matchingTenders.toSorted((first, second) => second.fitScore - first.fitScore);
  }, [tenders, selectedStatus, searchText]);

  const selectedTender = tenders.find((tender) => tender.id === selectedTenderId);

  const changeSelectedStatus = (status: TenderStatus) => {
    setTenders((currentTenders) => currentTenders.map((tender) => (tender.id === selectedTenderId ? { ...tender, status } : tender)));
  };

  return {
    tenders,
    statusOptions,
    selectedStatus,
    searchText,
    visibleTenders,
    selectedTender,
    selectedTenderId,
    setSelectedStatus,
    setSearchText,
    setSelectedTenderId,
    closeTender: () => setSelectedTenderId(""),
    changeSelectedStatus,
  };
};
