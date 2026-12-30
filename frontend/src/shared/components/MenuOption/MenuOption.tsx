import { Link } from "react-router-dom";
import type { MenuOptionProps } from "../../interfaces/menu";
import { IconTile } from "../IconTile/IconTile";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/MenuOption.css";

export const MenuOption = ({ label, description, iconName, iconTone = "plain", iconTileTone, trailing, isSelected, to, onSelect }: MenuOptionProps) => {
  const hasSelection = isSelected !== undefined;
  const content = (
    <>
      {iconName && iconTone === "tile" ? <IconTile iconName={iconName} size="small" tone={iconTileTone} /> : null}
      {iconName && iconTone === "plain" ? <StudioIcon name={iconName} /> : null}
      <span className="menu-option-text">
        <span className="menu-option-label">{label}</span>
        {description ? <span className="menu-option-description">{description}</span> : null}
      </span>
      {trailing ? <span className="menu-option-trailing">{trailing}</span> : null}
      {isSelected ? <StudioIcon name="check" size={14} /> : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className="menu-option" role="menuitem" onClick={onSelect}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className="menu-option" role={hasSelection ? "menuitemradio" : "menuitem"} aria-checked={hasSelection ? isSelected : undefined} onClick={onSelect}>
      {content}
    </button>
  );
};
