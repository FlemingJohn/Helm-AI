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
  grid: "M2.5 2.5h4.5v4.5H2.5zM9 2.5h4.5v4.5H9zM2.5 9h4.5v4.5H2.5zM9 9h4.5v4.5H9z",
  layers: "M8 2.5l5.5 3L8 8.5 2.5 5.5zM2.5 8L8 11l5.5-3M2.5 10.5L8 13.5l5.5-3",
  shield: "M8 2l5 2v3.5c0 3-2.2 5.2-5 6.5-2.8-1.3-5-3.5-5-6.5V4zM6 8l1.5 1.5L10.5 6.5",
  graph: "M4 4a1.5 1.5 0 1 1 0 .01M12 4a1.5 1.5 0 1 1 0 .01M8 12a1.5 1.5 0 1 1 0 .01M5.2 5l2 5.6M10.8 5l-2 5.6M5.5 4h5",
  chart: "M2.5 13.5h11M4 11l3-3.5 2.5 2L13 5M10.5 5H13v2.5",
  cube: "M8 2l5.5 3v6L8 14l-5.5-3V5zM2.5 5L8 8l5.5-3M8 8v6",
  sheet: "M3 2.5h10v11H3zM3 6h10M3 9.5h10M6.5 6v7.5",
  mail: "M2.5 4h11v8h-11zM2.5 4.5L8 9l5.5-4.5",
  folder: "M2 4.5h4.5l1.5 1.5h6v7H2z",
  cloud: "M4.5 12.5h7a3 3 0 0 0 .3-6 4 4 0 0 0-7.6-1A3.3 3.3 0 0 0 4.5 12.5z",
  globe: "M8 2.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zM2.5 8h11M8 2.5c1.6 1.6 2.4 3.4 2.4 5.5S9.6 11.9 8 13.5M8 2.5C6.4 4.1 5.6 5.9 5.6 8s.8 3.9 2.4 5.5",
  book: "M3 3h4c.6 0 1 .4 1 1v9.5c0-.6-.4-1-1-1H3zM13 3H9c-.6 0-1 .4-1 1v9.5c0-.6.4-1 1-1h4z",
  compare: "M3 3h4v10H3zM9 3h4v10H9z",
  news: "M3 3h8v10H4a1 1 0 0 1-1-1zM11 6h2v6a1 1 0 0 1-2 0M5 5.5h4M5 8h4M5 10.5h2.5",
  history: "M3 8a5 5 0 1 0 1.5-3.5M3 3v2.5h2.5M8 5.5V8l1.8 1.2",
  message: "M2.5 3.5h11v7.5H6.5L4 13v-2H2.5z",
  lock: "M4 7.5h8v6H4zM5.5 7.5V5.5a2.5 2.5 0 0 1 5 0v2",
  "eye-off": "M2 8s2.2-4 6-4 6 4 6 4-2.2 4-6 4-6-4-6-4zM8 6.5a1.5 1.5 0 1 1 0 3M3 13L13 3",
  server: "M3 3h10v4H3zM3 9h10v4H3zM5 5h.1M5 11h.1",
  laptop: "M3.5 4h9v6.5h-9zM2 12.5h12",
  pencil: "M10.5 2.5l3 3-7.5 7.5H3v-3zM9 4l3 3",
  anchor: "M8 4.5a1.5 1.5 0 1 1 0-.01M8 4.5V14M5.5 7h5M3 9.5c0 2.5 2.2 4.5 5 4.5s5-2 5-4.5",
  ruler: "M2 10.5L10.5 2 14 5.5 5.5 14zM5 8.5l1.2 1.2M7 6.5l1.2 1.2M9 4.5l1.2 1.2",
  scale: "M8 2.5v11M4 13.5h8M3 5.5h10M3 5.5L1.5 9h3zM13 5.5L11.5 9h3z",
  spark: "M8 2l1.4 4.6L14 8l-4.6 1.4L8 14l-1.4-4.6L2 8l4.6-1.4z",
  retry: "M3 6.5A5 5 0 0 1 12.5 5M13 9.5A5 5 0 0 1 3.5 11M12.5 2.5V5H10M3.5 13.5V11H6",
  play: "M5 3.5l7 4.5-7 4.5z",
  plus: "M8 3v10M3 8h10",
  infinity: "M4.5 5.5c-1.4 0-2.5 1.1-2.5 2.5s1.1 2.5 2.5 2.5c2.5 0 4.5-5 7-5 1.4 0 2.5 1.1 2.5 2.5s-1.1 2.5-2.5 2.5c-2.5 0-4.5-5-7-5z",
  user: "M8 3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 13.5c0-2.5 2.2-4 5-4s5 1.5 5 4",
  drawing: "M2.5 3h11v10h-11zM4.5 10.5l2.5-3 2 2 2.5-3.5M4.5 5h3",
};

export const StudioIcon = ({ name, size = 16 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d={iconPaths[name]} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
