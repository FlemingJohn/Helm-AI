export interface OperatingModelStage {
  id: string;
  tabLabel: string;
  cardTitle: string;
  cardDescription: string;
  caption: string;
}

export interface ModelCardStackProps {
  stages: OperatingModelStage[];
  activeIndex: number;
}
