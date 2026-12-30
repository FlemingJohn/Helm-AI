import type { NavigationMenuPanelProps } from "../../interfaces/navigation";
import { MenuGroupList } from "./MenuGroupList";
import { MenuPreviewCard } from "./MenuPreviewCard";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";

export const PlatformMenu = ({ menu, onSelectTarget }: NavigationMenuPanelProps) => {
  const [platformGroup, integrationGroup] = menu.groups;

  return (
    <div className="navigation-menu-inner navigation-menu-platform">
      {platformGroup ? (
        <MenuGroupList group={platformGroup} columnCount={2} showDescriptions onSelectTarget={onSelectTarget} />
      ) : null}
      <span className="navigation-menu-divider" />
      <div className="navigation-menu-integrations">
        {integrationGroup ? (
          <MenuGroupList group={integrationGroup} columnCount={2} showDescriptions={false} onSelectTarget={onSelectTarget} />
        ) : null}
        <button type="button" className="navigation-menu-more" onClick={() => onSelectTarget("integrations")}>
          All integrations
          <StudioIcon name="arrow-right" size={14} />
        </button>
      </div>
      {menu.preview ? <MenuPreviewCard preview={menu.preview} onSelectTarget={onSelectTarget} /> : null}
    </div>
  );
};
