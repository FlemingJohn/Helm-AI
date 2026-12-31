import { Link } from "react-router-dom";
import type { TileCardProps } from "../../interfaces/layout";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/TileCard.css";

export const TileCard = ({ iconName, title, subtitle, description, topEnd, footerStart, footerEnd, to, children }: TileCardProps) => {
  const hasFooter = footerStart !== undefined || footerEnd !== undefined;
  const content = (
    <>
      <span className="tile-card-top">
        <span className="tile-card-heading">
          <StudioIcon name={iconName} size={18} />
          <span className="tile-card-title">{title}</span>
        </span>
        {topEnd}
      </span>
      {subtitle ? <span className="tile-card-subtitle">{subtitle}</span> : null}
      {description ? <span className="tile-card-description">{description}</span> : null}
      {children}
      {hasFooter ? (
        <span className="tile-card-footer">
          <span className="tile-card-footer-start">{footerStart}</span>
          {footerEnd}
        </span>
      ) : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className="tile-card tile-card-link">
        {content}
      </Link>
    );
  }

  return <article className="tile-card">{content}</article>;
};
