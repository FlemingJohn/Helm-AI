import { account } from "../../../../shared/mock-data/account";
import { formatDate } from "../../../../shared/formatters/formatDate";
import { SettingsSectionHeading } from "../SettingsSectionHeading";
import "../../styles/ProfileSection.css";

export const ProfileSection = () => (
  <section>
    <SettingsSectionHeading title="Profile" description="Your name and email come from your company sign-in." />
    <div className="profile-section-card">
      <div className="profile-section-banner" />
      <div className="profile-section-identity">
        <span className="profile-section-avatar">{account.initials}</span>
        <span>
          <span className="profile-section-name">{account.name}</span>
          <span className="profile-section-email">{account.email}</span>
        </span>
        <span className="profile-section-role">{account.role}</span>
      </div>
      <dl className="profile-section-facts">
        <div>
          <dt>Name</dt>
          <dd>{account.name}</dd>
        </div>
        <div>
          <dt>Email address</dt>
          <dd>{account.email}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{account.role}</dd>
        </div>
        <div>
          <dt>Joined on</dt>
          <dd>{formatDate(account.joinedOn)}</dd>
        </div>
      </dl>
    </div>
  </section>
);
