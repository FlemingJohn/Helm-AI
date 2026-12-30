import type { StudioIconName } from "../../../shared/interfaces/icon";

export interface IntegrationGroupContent {
  name: string;
  iconName: StudioIconName;
  description: string;
}

export const integrationGroups: IntegrationGroupContent[] = [
  { name: "Mail and files", iconName: "mail", description: "Where enquiries arrive and where drawings, rule books and rate sheets live." },
  { name: "Tenders", iconName: "globe", description: "Public portals that Tender Scout reads every morning." },
  { name: "Business systems", iconName: "server", description: "Your ERP for rates going in and won quotes going out." },
  { name: "Engineering", iconName: "drawing", description: "CAD exports, so rule checks always see the latest revision." },
];
