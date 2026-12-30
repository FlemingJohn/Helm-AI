export type StudioIconName =
  | "dashboard"
  | "quotation"
  | "tender"
  | "hull"
  | "run"
  | "arrow-right"
  | "chevron-down"
  | "search"
  | "check"
  | "alert"
  | "clock"
  | "upload";

export interface IconProps {
  name: StudioIconName;
  size?: number;
}
