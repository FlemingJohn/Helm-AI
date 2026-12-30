import type { StudioIconName } from "../../../shared/interfaces/icon";
import type { BackdropTone } from "../../../shared/interfaces/texturedBackdrop";

export type NavigationMenuLayout = "platform" | "agents" | "why" | "resources";

export type MenuPreviewVariant = "workflow" | "stages";

export interface NavigationMenuItem {
  title: string;
  description?: string;
  iconName: StudioIconName;
  targetId: string;
}

export interface NavigationMenuGroup {
  label: string;
  items: NavigationMenuItem[];
}

export interface MenuPreview {
  variant: MenuPreviewVariant;
  title: string;
  description?: string;
  actionLabel: string;
  targetId: string;
  tone: BackdropTone;
}

export interface AudienceCard {
  id: string;
  title: string;
  description: string;
  tone: BackdropTone;
  iconName: StudioIconName;
}

export interface TrustBadge {
  title: string;
  description: string;
  iconName: StudioIconName;
}

export interface ArticleLink {
  title: string;
  tone: BackdropTone;
}

export interface NavigationMenu {
  layout: NavigationMenuLayout;
  groups: NavigationMenuGroup[];
  preview?: MenuPreview;
  audiences?: AudienceCard[];
  trustBadges?: TrustBadge[];
  articles?: ArticleLink[];
}

export interface NavigationEntry {
  id: string;
  label: string;
  targetId?: string;
  menu?: NavigationMenu;
}

export interface NavigationMenuPanelProps {
  menu: NavigationMenu;
  onSelectTarget: (targetId: string) => void;
}

export interface MenuGroupListProps {
  group: NavigationMenuGroup;
  columnCount: number;
  showDescriptions: boolean;
  onSelectTarget: (targetId: string) => void;
}

export interface MenuPreviewCardProps {
  preview: MenuPreview;
  onSelectTarget: (targetId: string) => void;
}
