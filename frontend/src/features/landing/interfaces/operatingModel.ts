import type { StudioIconName } from "../../../shared/interfaces/icon";

export interface OperatingModelStage {
  id: string;
  tabLabel: string;
  cardTitle: string;
  cardDescription: string;
  caption: string;
  ownerLabel: string;
  iconName: StudioIconName;
  stepIndex: number;
}

export interface ModelCardStackProps {
  stages: OperatingModelStage[];
  activeIndex: number;
}

export interface ModelStepLineProps {
  stepLabels: string[];
  activeStepIndex: number;
}
