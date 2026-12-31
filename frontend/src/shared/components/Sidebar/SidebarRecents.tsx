import { Link, NavLink } from "react-router-dom";
import { useRecentsFilter } from "../../hooks/useRecentsFilter";
import { useRecentsSearch } from "../../hooks/useRecentsSearch";
import { useToggle } from "../../hooks/useToggle";
import type { SidebarRecentsProps } from "../../interfaces/appShell";
import { IconButton } from "../IconButton/IconButton";
import { StudioIcon } from "../Icons/StudioIcon";
import { Popover } from "../Popover/Popover";
import { RecentsFilterMenu } from "./RecentsFilterMenu";

export const SidebarRecents = ({ recentChats }: SidebarRecentsProps) => {
  const expanded = useToggle(true);
  const filterMenu = useToggle(false);
  const { filterGroups, selectedValues, selectValue } = useRecentsFilter();
  const { searchText, setSearchText, shownChats, hasNoMatch } = useRecentsSearch(recentChats);

  return (
    <section className="sidebar-recents" aria-label="Recents">
      <div className="sidebar-recents-header">
        <button type="button" className="sidebar-recents-title" aria-expanded={expanded.isOn} onClick={expanded.toggle}>
          Recents
          <StudioIcon name="chevron-down" size={12} />
        </button>
        <IconButton iconName="filter" label="Filter and group recents" isActive={filterMenu.isOn} onClick={filterMenu.toggle} />
        <Popover isOpen={filterMenu.isOn} onClose={filterMenu.turnOff} className="recents-filter-popover">
          <RecentsFilterMenu groups={filterGroups} selectedValues={selectedValues} onSelect={selectValue} />
        </Popover>
      </div>
      {expanded.isOn ? (
        <>
          <label className="sidebar-recents-search">
            <StudioIcon name="search" size={13} />
            <input type="search" placeholder="Search chats" aria-label="Search chats" value={searchText} onChange={(event) => setSearchText(event.target.value)} />
          </label>
          <ul className="sidebar-recents-list">
            {shownChats.map((chat) => (
              <li key={chat.id}>
                <NavLink to={`/studio/chats/${chat.id}`} className={({ isActive }) => (isActive ? "sidebar-recent-item sidebar-recent-item-active" : "sidebar-recent-item")} title={chat.title}>
                  {chat.title}
                </NavLink>
              </li>
            ))}
          </ul>
          {hasNoMatch ? <p className="sidebar-recents-empty">No chats match</p> : null}
          <Link to="/studio/chats" className="sidebar-recents-all">
            All chats
            <StudioIcon name="arrow-right" size={12} />
          </Link>
        </>
      ) : null}
    </section>
  );
};
