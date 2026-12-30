import type { NavigationMenuPanelProps } from "../../interfaces/navigation";
import { MenuGroupList } from "./MenuGroupList";
import { MenuPreviewCard } from "./MenuPreviewCard";

export const AgentsMenu = ({ menu, onSelectTarget }: NavigationMenuPanelProps) => {
  const [jobGroup] = menu.groups;

  return (
    <div className="navigation-menu-inner navigation-menu-agents">
      {jobGroup ? <MenuGroupList group={jobGroup} columnCount={2} showDescriptions onSelectTarget={onSelectTarget} /> : null}
      {menu.preview ? <MenuPreviewCard preview={menu.preview} onSelectTarget={onSelectTarget} /> : null}
    </div>
  );
};
