import type { AvatarProps } from "../../interfaces/avatar";
import "../../styles/Avatar.css";

export const Avatar = ({ initials, size = "medium" }: AvatarProps) => (
  <span className={`avatar avatar-${size}`} aria-hidden="true">
    {initials}
  </span>
);
