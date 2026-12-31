import type { StudioIconName } from "../interfaces/icon";

export interface NoticedItem {
  id: string;
  iconName: StudioIconName;
  title: string;
  note: string;
  actionLabel: string;
  path: string;
}
