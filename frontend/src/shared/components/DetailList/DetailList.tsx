import type { DetailListProps } from "../../interfaces/layout";
import "../../styles/DetailList.css";

export const DetailList = ({ items, layout }: DetailListProps) => (
  <dl className={`detail-list detail-list-${layout}`}>
    {items.map((item) => (
      <div key={item.term} className="detail-list-item">
        <dt className="detail-list-term">{item.term}</dt>
        <dd className="detail-list-value">{item.value}</dd>
      </div>
    ))}
  </dl>
);
