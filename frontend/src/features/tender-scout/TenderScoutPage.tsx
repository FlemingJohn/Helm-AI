import { Button } from "../../shared/components/Button/Button";
import { FilterChips } from "../../shared/components/FilterChips/FilterChips";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { TenderDrawer } from "./components/TenderDrawer/TenderDrawer";
import { TenderTable } from "./components/TenderTable/TenderTable";
import { useTenderFilters } from "./hooks/useTenderFilters";
import "./styles/TenderScoutPage.css";

const today = new Date("2026-12-30");

export const TenderScoutPage = () => {
  const {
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
  } = useTenderFilters();

  return (
    <PageFrame title="Tender Scout" actions={<Button variant="glass">Manage portals</Button>}>
      <div className="tender-scout-toolbar">
        <p className="tender-scout-note">Read from 2 portals at 7 AM today and scored against your past projects.</p>
        <div className="tender-scout-filters">
          <SearchField label="Search tenders" value={searchText} onChange={setSearchText} />
          <FilterChips label="Filter tenders by status" options={statusOptions} selectedValue={selectedStatus} onSelect={setSelectedStatus} />
        </div>
      </div>
      <div className={selectedTender ? "tender-scout-layout tender-scout-layout-open" : "tender-scout-layout"}>
        <TenderTable tenders={visibleTenders} selectedTenderId={selectedTenderId} today={today} onSelectTender={setSelectedTenderId} />
        {selectedTender ? <TenderDrawer tender={selectedTender} today={today} onClose={closeTender} /> : null}
      </div>
    </PageFrame>
  );
};
