import type { StudioIconName } from "../../../shared/interfaces/icon";

export interface MenuNodeRow {
  label: string;
  value: string;
}

export interface MenuWorkflowNode {
  kind: string;
  iconName: StudioIconName;
  title: string;
  subtitle: string;
  rows: MenuNodeRow[];
}

export interface MenuStageRow {
  stage: string;
  label: string;
  iconName: StudioIconName;
}
