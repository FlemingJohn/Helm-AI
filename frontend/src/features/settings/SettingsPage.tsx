import { useNavigate } from "react-router-dom";
import { IconButton } from "../../shared/components/IconButton/IconButton";
import { Modal } from "../../shared/components/Modal/Modal";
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

  const closeSettings = () => {
    navigate("/studio");
  };

  return (
    <Modal label="Settings" size="large" onClose={closeSettings}>
      <div className="settings-layout">
        <SettingsRail activeSection={activeSection} />
        <div className="settings-content">
          <span className="settings-close">
            <IconButton iconName="close" label="Close settings" onClick={closeSettings} />
          </span>
          {activeSection === "profile" ? <ProfileSection /> : null}
          {activeSection === "appearance" ? <AppearanceSection /> : null}
          {activeSection === "organisation" ? <OrganisationSection /> : null}
          {activeSection === "members" ? <MembersSection /> : null}
          {activeSection === "usage" ? <UsageSection /> : null}
        </div>
      </div>
    </Modal>
  );
};
