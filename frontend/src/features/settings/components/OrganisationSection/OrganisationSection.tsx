import { Button } from "../../../../shared/components/Button/Button";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { ToggleSwitch } from "../../../../shared/components/ToggleSwitch/ToggleSwitch";
import { account } from "../../../../shared/mock-data/account";
import { useToggle } from "../../../../shared/hooks/useToggle";
import { SettingsSectionHeading } from "../SettingsSectionHeading";
import "../../styles/OrganisationSection.css";

export const OrganisationSection = () => {
  const keepDataInIndia = useToggle(true);

  return (
    <section>
      <SettingsSectionHeading title="Organisation" description={`Workspace defaults for everyone in ${account.workspaceName}.`} />
      <div className="organisation-section-card">
        <h2 className="organisation-section-card-title">Workspace</h2>
        <dl className="organisation-section-workspace">
          <div>
            <dt>Name</dt>
            <dd>{account.workspaceName}</dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd className="organisation-section-url">
              {account.workspaceUrl}
              <button type="button" className="organisation-section-copy" aria-label="Copy workspace address">
                <StudioIcon name="copy" size={14} />
              </button>
            </dd>
          </div>
        </dl>
      </div>
      <div className="organisation-section-card organisation-section-row">
        <span>
          <span className="organisation-section-card-title">Approval timeout</span>
          <span className="organisation-section-description">How long an approval waits before Helm reminds the approver again.</span>
        </span>
        <span className="organisation-section-action">
          <Button variant="glass">
            <StudioIcon name="clock" />
            Change timeout
          </Button>
          <span className="organisation-section-current">Current: 2 working days</span>
        </span>
      </div>
      <p className="organisation-section-group">Data</p>
      <div className="organisation-section-card organisation-section-row">
        <span>
          <span className="organisation-section-card-title">Keep data in India</span>
          <span className="organisation-section-description">Drawings, quotes and run records stay in the Mumbai region.</span>
        </span>
        <ToggleSwitch label="Keep data in India" isOn={keepDataInIndia.isOn} onToggle={keepDataInIndia.toggle} />
      </div>
    </section>
  );
};
