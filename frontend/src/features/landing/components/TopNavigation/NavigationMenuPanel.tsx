import type { NavigationMenuPanelProps } from "../../interfaces/navigation";
import { AgentsMenu } from "./AgentsMenu";
import { PlatformMenu } from "./PlatformMenu";
import { ResourcesMenu } from "./ResourcesMenu";
import { WhyHelmMenu } from "./WhyHelmMenu";

export const NavigationMenuPanel = ({ menu, onSelectTarget }: NavigationMenuPanelProps) => (
  <div className="navigation-menu-panel" role="menu">
    {menu.layout === "platform" ? <PlatformMenu menu={menu} onSelectTarget={onSelectTarget} /> : null}
    {menu.layout === "agents" ? <AgentsMenu menu={menu} onSelectTarget={onSelectTarget} /> : null}
    {menu.layout === "why" ? <WhyHelmMenu menu={menu} onSelectTarget={onSelectTarget} /> : null}
    {menu.layout === "resources" ? <ResourcesMenu menu={menu} onSelectTarget={onSelectTarget} /> : null}
  </div>
);
