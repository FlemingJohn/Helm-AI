import { Link } from "react-router-dom";
import type { BackLinkProps } from "../../interfaces/backLink";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/BackLink.css";

export const BackLink = ({ label, to }: BackLinkProps) => (
  <Link to={to} className="back-link">
    <StudioIcon name="arrow-left" size={12} />
    {label}
  </Link>
);
