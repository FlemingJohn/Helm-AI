export type AvatarSize = "small" | "medium" | "large";

export interface AvatarProps {
  initials: string;
  size?: AvatarSize;
}
