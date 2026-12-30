import type { TenderListProps } from "../../interfaces/tenderScout";
import { TenderCard } from "./TenderCard";
import "../../styles/TenderList.css";

export const TenderList = ({ tenders, today }: TenderListProps) => {
  if (tenders.length === 0) {
    return <p className="tender-list-empty">No tenders match these filters.</p>;
  }

  return (
    <div className="tender-list">
      {tenders.map((tender) => (
        <TenderCard key={tender.id} tender={tender} today={today} />
      ))}
    </div>
  );
};
