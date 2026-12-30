import { useRecentsFilter } from "../../hooks/useRecentsFilter";
import { useToggle } from "../../hooks/useToggle";
import type { SidebarRecentsProps } from "../../interfaces/appShell";
import { StudioIcon } from "../Icons/StudioIcon";
import { Popover } from "../Popover/Popover";
import { RecentsFilterMenu } from "./RecentsFilterMenu";

export const SidebarRecents = ({ recentChats }: SidebarRecentsProps) => {
  const expanded = useToggle(true);
  const filterMenu = useToggle(false);
  const { filterGroups, selectedValues, selectValue } = useRecentsFilter();

  return (
    <section className="sidebar-recents" aria-label="Recents">
      <div className="sidebar-recents-header">
        <button type="button" className="sidebar-recents-title" aria-expanded={expanded.isOn} onClick={expanded.toggle}>
          Recents
          <StudioIcon name="chevron-down" size={12} />
        </button>
        <button type="button" className="sidebar-icon-button" aria-label="Filter and group recents" onClick={filterMenu.toggle}>
          <StudioIcon name="filter" />
        </button>
        <Popover isOpen={filterMenu.isOn} onClose={filterMenu.turnOff} className="recents-filter-popover">
          <RecentsFilterMenu groups={filterGroups} selectedValues={selectedValues} onSelect={selectValue} />
        </Popover>
      </div>
      {expanded.isOn ? (
        <ul className="sidebar-recents-list">
          {recentChats.map((chat) => (
            <li key={chat.id}>
              <button type="button" className="sidebar-recent-item" title={chat.title}>
                {chat.title}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
};
