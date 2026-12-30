import { useState } from "react";
import { Link } from "react-router-dom";
import { Avatar } from "../../../../shared/components/Avatar/Avatar";
import { SearchField } from "../../../../shared/components/SearchField/SearchField";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { account } from "../../../../shared/mock-data/account";
import { usageQuotas } from "../../../../shared/mock-data/usageQuotas";
import { settingsLinkGroups } from "../../content/settingsNavigation";
import type { SettingsRailProps } from "../../interfaces/settings";
import "../../styles/SettingsRail.css";

export const SettingsRail = ({ activeSection }: SettingsRailProps) => {
  const [searchText, setSearchText] = useState("");
  const runQuota = usageQuotas[0];

  return (
    <aside className="settings-rail" aria-label="Settings navigation">
      <div className="settings-rail-identity">
        <Avatar initials={account.initials} />
        <span>
          <span className="settings-rail-name">{account.name}</span>
          <span className="settings-rail-workspace">{account.workspaceName}</span>
          <span className="settings-rail-workspace">{account.planName} plan</span>
        </span>
      </div>
      <SearchField label="Search settings" value={searchText} onChange={setSearchText} />
      <nav className="settings-rail-navigation" aria-label="Settings pages">
        {settingsLinkGroups.map((group) => (
          <div key={group.title} className="settings-rail-group">
            <p className="settings-rail-group-title">{group.title}</p>
            {group.links.map((link) => (
              <Link
                key={link.section}
                to={`/studio/settings/${link.section}`}
                className={link.section === activeSection ? "settings-rail-link settings-rail-link-active" : "settings-rail-link"}
              >
                <StudioIcon name={link.iconName} />
                {link.label}
              </Link>
            ))}
          </div>
        ))}
      </nav>
      {runQuota ? (
        <div className="settings-rail-usage">
          <span className="settings-rail-usage-row">
            <StudioIcon name="run" size={14} />
            {runQuota.name}
            <span className="settings-rail-usage-left">{runQuota.quota - runQuota.used} left</span>
          </span>
          <Link to="/studio/settings/usage" className="settings-rail-usage-link">
            See usage
          </Link>
        </div>
      ) : null}
    </aside>
  );
};
