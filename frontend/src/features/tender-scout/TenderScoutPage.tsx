import { useState } from "react";
import { Button } from "../../shared/components/Button/Button";
import { FilterChips } from "../../shared/components/FilterChips/FilterChips";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { PageToolbar } from "../../shared/components/PageToolbar/PageToolbar";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { useSimulatedLoading } from "../../shared/hooks/useSimulatedLoading";
import { useToast } from "../../shared/hooks/useToast";
import { DropTenderDialog } from "./components/DropTenderDialog/DropTenderDialog";
import { TenderDrawer } from "./components/TenderDrawer/TenderDrawer";
import { TenderStats } from "./components/TenderStats/TenderStats";
import { TenderTable } from "./components/TenderTable/TenderTable";
import { useTenderFilters } from "./hooks/useTenderFilters";
import { useTenderStats } from "./hooks/useTenderStats";
import "./styles/TenderScoutPage.css";

const today = new Date("2026-12-30");

export const TenderScoutPage = () => {
  const tenderFilters = useTenderFilters();
  const tenderStats = useTenderStats(tenderFilters.tenders, today);
  const [isConfirmingDrop, setIsConfirmingDrop] = useState(false);
  const { showToast } = useToast();
  const isLoading = useSimulatedLoading();
  const { selectedTender } = tenderFilters;

  const shortlistTender = () => {
    tenderFilters.changeSelectedStatus("shortlisted");
    showToast({ tone: "success", title: "Tender shortlisted", description: "Next, check the documents and start the bid." });
  };

  const startBid = () => {
    tenderFilters.changeSelectedStatus("bidding");
    showToast({ tone: "success", title: "Bid started", description: "Helm made a bid checklist from the tender documents." });
  };

  const dropTender = () => {
    tenderFilters.changeSelectedStatus("dropped");
    setIsConfirmingDrop(false);
    showToast({ tone: "info", title: "Marked as no bid", description: "You can find it again under Dropped." });
  };

  return (
    <PageFrame
      title="Tender Scout"
      iconName="tender"
      description="Finds new tenders every morning and scores each one against your past projects."
      metaItems={[
        { iconName: "globe", label: "2 portals" },
        { iconName: "clock", label: "Read at 7 AM today" },
        { iconName: "tender", label: `${tenderFilters.tenders.length} tenders` },
      ]}
      actions={
        <Button variant="glass">
          <StudioIcon name="globe" />
          Manage portals
        </Button>
      }
    >
      <div className="tender-scout-page">
        <TenderStats summary={tenderStats} />
        <PageToolbar>
          <SearchField label="Search tenders" value={tenderFilters.searchText} onChange={tenderFilters.setSearchText} />
          <FilterChips label="Filter tenders by status" options={tenderFilters.statusOptions} selectedValue={tenderFilters.selectedStatus} onSelect={tenderFilters.setSelectedStatus} />
        </PageToolbar>
        <div className={selectedTender ? "tender-scout-layout tender-scout-layout-open" : "tender-scout-layout"}>
          <TenderTable
            tenders={tenderFilters.visibleTenders}
            selectedTenderId={tenderFilters.selectedTenderId}
            today={today}
            isLoading={isLoading}
            isCompact={selectedTender !== undefined}
            onSelectTender={tenderFilters.setSelectedTenderId}
          />
          {selectedTender ? (
            <TenderDrawer
              tender={selectedTender}
              today={today}
              onClose={tenderFilters.closeTender}
              onShortlist={shortlistTender}
              onStartBid={startBid}
              onDrop={() => setIsConfirmingDrop(true)}
            />
          ) : null}
        </div>
      </div>
      {isConfirmingDrop && selectedTender ? <DropTenderDialog tenderTitle={selectedTender.title} onConfirm={dropTender} onCancel={() => setIsConfirmingDrop(false)} /> : null}
    </PageFrame>
  );
};
