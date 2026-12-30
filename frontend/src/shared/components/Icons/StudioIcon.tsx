import type { IconProps, StudioIconName } from "../../interfaces/icon";

const iconPaths: Record<StudioIconName, string> = {
  dashboard: "M3 3h4.5v6H3zM8.5 3H13v3.5H8.5zM8.5 7.5H13V13H8.5zM3 10h4.5v3H3z",
  quotation: "M4 2.5h6l2.5 2.5v8.5H4zM9.5 2.5V5H12M6 8h4.5M6 10.5h3",
  tender: "M2.5 5.5h11v7.5h-11zM5.5 5.5V3.5h5v2M2.5 8.5h11",
  hull: "M2 5.5h12M2.8 5.5c.4 3.5 2.5 5.5 5.2 5.5s4.8-2 5.2-5.5M8 11v2.5",
  run: "M3 4h3v3H3zM10 4h3v3h-3zM6.5 11h3v3h-3zM6 5.5h4M4.5 7v2.5h3.5V11M11.5 7v2.5H8",
  "arrow-right": "M3.5 8h9M9 4.5L12.5 8 9 11.5",
  "chevron-down": "M4 6l4 4 4-4",
  search: "M7.2 2.7a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zM10.6 10.6l3 3",
  check: "M3.5 8.5l3 3 6-7",
  alert: "M8 2.5l6 11H2zM8 6.5v3.5M8 11.8v.2",
  clock: "M8 2.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zM8 5v3.2l2 1.3",
  upload: "M8 11V3M4.8 6.2L8 3l3.2 3.2M3 11v2h10v-2",
};

export const StudioIcon = ({ name, size = 16 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d={iconPaths[name]} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
