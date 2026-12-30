import type { StudioIconName } from "../interfaces/icon";

export interface Integration {
  id: string;
  name: string;
  description: string;
  groupName: string;
  iconName: StudioIconName;
  isInstalled: boolean;
  usedBy: string[];
  access: string[];
  lastSyncLabel?: string;
}

export interface McpConnector {
  id: string;
  name: string;
  availability: string;
  toolCount: number;
  addedBy: string;
}
