import type { IconButtonProps } from "../../interfaces/iconButton";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/IconButton.css";

export const IconButton = ({ iconName, label, onClick, variant = "ghost", isActive = false, isDisabled = false, iconSize = 16 }: IconButtonProps) => {
  const classNames = ["icon-button", `icon-button-${variant}`, isActive ? "icon-button-active" : ""].filter(Boolean).join(" ");

  return (
    <button type="button" className={classNames} aria-label={label} title={label} aria-pressed={isActive} disabled={isDisabled} onClick={onClick}>
      <StudioIcon name={iconName} size={iconSize} />
    </button>
  );
};
