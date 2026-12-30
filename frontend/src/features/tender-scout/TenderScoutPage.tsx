import { PageHeading } from "../../shared/components/PageHeading/PageHeading";
import { TenderFilters } from "./components/TenderFilters/TenderFilters";
import { TenderList } from "./components/TenderList/TenderList";
import { useTenderFilters } from "./hooks/useTenderFilters";

const today = new Date("2026-12-30");

export const TenderScoutPage = () => {
  const { statusOptions, selectedStatus, searchText, visibleTenders, setSelectedStatus, setSearchText } = useTenderFilters();

  return (
    <div className="tender-scout-page">
      <PageHeading
        eyebrow="Tender Scout"
        title="Tenders that fit your work"
        description="Read from tender portals every morning and scored against your past projects. Highest fit first."
      />
      <TenderFilters
        statusOptions={statusOptions}
        selectedStatus={selectedStatus}
        searchText={searchText}
        onStatusChange={setSelectedStatus}
        onSearchTextChange={setSearchText}
      />
      <TenderList tenders={visibleTenders} today={today} />
    </div>
  );
};
