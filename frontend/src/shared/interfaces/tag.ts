export type TagTone = "outline" | "filled" | "warning";

export interface TagProps {
  label: string;
  tone?: TagTone;
}
