import { useNavigate } from "react-router-dom";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { AppearanceSection } from "./components/AppearanceSection/AppearanceSection";
import { MembersSection } from "./components/MembersSection/MembersSection";
import { OrganisationSection } from "./components/OrganisationSection/OrganisationSection";
import { ProfileSection } from "./components/ProfileSection/ProfileSection";
import { SettingsRail } from "./components/SettingsRail/SettingsRail";
import { UsageSection } from "./components/UsageSection/UsageSection";
import { useSettingsSection } from "./hooks/useSettingsSection";
import "./styles/SettingsPage.css";

export const SettingsPage = () => {
  const navigate = useNavigate();
  const { activeSection } = useSettingsSection();

  return (
    <div className="settings-page">
      <div className="settings-dialog" role="dialog" aria-label="Settings">
        <SettingsRail activeSection={activeSection} />
        <div className="settings-content">
          <button type="button" className="settings-close" aria-label="Close settings" onClick={() => navigate("/studio")}>
            <StudioIcon name="close" />
          </button>
          {activeSection === "profile" ? <ProfileSection /> : null}
          {activeSection === "appearance" ? <AppearanceSection /> : null}
          {activeSection === "organisation" ? <OrganisationSection /> : null}
          {activeSection === "members" ? <MembersSection /> : null}
          {activeSection === "usage" ? <UsageSection /> : null}
        </div>
      </div>
    </div>
  );
};
