export interface NavigationMenuItem {
  title: string;
  description: string;
  targetId: string;
}

export interface NavigationEntry {
  id: string;
  label: string;
  targetId?: string;
  menuItems?: NavigationMenuItem[];
}

export interface NavigationMenuPanelProps {
  entry: NavigationEntry;
  onSelectTarget: (targetId: string) => void;
}
