import { Link } from "react-router-dom";
import { account } from "../../mock-data/account";
import { accountMenuLinks } from "../../mock-data/accountMenuLinks";
import { usageQuotas } from "../../mock-data/usageQuotas";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/AccountMenu.css";

export const AccountMenu = () => {
  const runQuota = usageQuotas[0];

  return (
    <div className="account-menu">
      <div className="account-menu-identity">
        <span className="account-menu-avatar">{account.initials}</span>
        <div>
          <p className="account-menu-name">{account.workspaceName}</p>
          <p className="account-menu-plan">{account.planName} plan</p>
        </div>
      </div>
      {runQuota ? (
        <div className="account-menu-usage">
          <div className="account-menu-usage-row">
            <span>{runQuota.name}</span>
            <span>
              {runQuota.used} of {runQuota.quota}
            </span>
          </div>
          <progress className="account-menu-usage-bar" value={runQuota.used} max={runQuota.quota} />
        </div>
      ) : null}
      <div className="account-menu-links">
        {accountMenuLinks.map((link) => (
          <Link key={link.path} to={link.path} className="account-menu-link" role="menuitem">
            <StudioIcon name={link.iconName} />
            {link.label}
          </Link>
        ))}
        <Link to="/studio/settings/appearance" className="account-menu-link" role="menuitem">
          <StudioIcon name="moon" />
          Appearance
          <span className="account-menu-link-value">Dark</span>
          <StudioIcon name="chevron-right" size={12} />
        </Link>
      </div>
      <Link to="/" className="account-menu-link account-menu-logout" role="menuitem">
        <StudioIcon name="logout" />
        Log out
      </Link>
    </div>
  );
};
