import type { MenuSectionProps } from "../../interfaces/menu";
import "../../styles/MenuSection.css";

export const MenuSection = ({ title, children }: MenuSectionProps) => (
  <div className="menu-section">
    {title ? <p className="menu-section-title">{title}</p> : null}
    {children}
  </div>
);
