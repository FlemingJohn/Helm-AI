import type { IconTileProps } from "../../interfaces/iconTile";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/IconTile.css";

const iconSizes = { small: 14, medium: 16, large: 20 };

export const IconTile = ({ iconName, size = "medium", tone = "neutral", isTinted = false }: IconTileProps) => {
  const classNames = ["icon-tile", `icon-tile-${size}`, `icon-tile-${tone}`, isTinted ? "icon-tile-tinted" : ""].filter(Boolean).join(" ");

  return (
    <span className={classNames}>
      <StudioIcon name={iconName} size={iconSizes[size]} />
    </span>
  );
};
