import { Link } from "react-router-dom";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { WaitingCardProps } from "../../interfaces/home";

export const WaitingCard = ({ item }: WaitingCardProps) => (
  <Link to={item.path} className="waiting-card">
    <span className="waiting-card-icon">
      <StudioIcon name={item.iconName} />
    </span>
    <span className="waiting-card-text">
      <span className={item.isLive ? "waiting-card-kind waiting-card-kind-live" : "waiting-card-kind"}>{item.kind}</span>
      <span className="waiting-card-title">{item.title}</span>
      <span className="waiting-card-detail">{item.detail}</span>
    </span>
    <StudioIcon name="arrow-right" />
  </Link>
);
