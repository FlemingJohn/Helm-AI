import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { TexturedBackdrop } from "../../../../shared/components/TexturedBackdrop/TexturedBackdrop";
import type { NavigationMenuPanelProps } from "../../interfaces/navigation";
import { MenuGroupList } from "./MenuGroupList";

export const ResourcesMenu = ({ menu, onSelectTarget }: NavigationMenuPanelProps) => (
  <div className="navigation-menu-inner navigation-menu-resources">
    <div className="resources-menu-groups">
      {menu.groups.map((group) => (
        <MenuGroupList key={group.label} group={group} columnCount={1} showDescriptions={false} onSelectTarget={onSelectTarget} />
      ))}
    </div>
    <span className="navigation-menu-divider" />
    <div className="resources-menu-visual">
      <TexturedBackdrop tone="mist" />
      <span className="resources-menu-curve resources-menu-curve-left" />
      <span className="resources-menu-curve resources-menu-curve-right" />
      <span className="resources-menu-query">
        <StudioIcon name="search" size={14} />
        Clause 3.2.1 in one query
      </span>
      <span className="resources-menu-node">
        <StudioIcon name="graph" size={18} />
      </span>
      <span className="resources-menu-node-label">Rules</span>
    </div>
    <div className="resources-menu-articles">
      {menu.articles?.map((article) => (
        <button key={article.title} type="button" className="resources-menu-article" onClick={() => onSelectTarget("faq")}>
          <span className="resources-menu-thumbnail">
            <TexturedBackdrop tone={article.tone} />
          </span>
          <span className="resources-menu-article-title">{article.title}</span>
        </button>
      ))}
      <button type="button" className="navigation-menu-more" onClick={() => onSelectTarget("faq")}>
        All posts
        <StudioIcon name="arrow-right" size={14} />
      </button>
    </div>
  </div>
);
