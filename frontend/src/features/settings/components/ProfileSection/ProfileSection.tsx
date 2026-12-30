import { Avatar } from "../../../../shared/components/Avatar/Avatar";
import { FactTable } from "../../../../shared/components/FactTable/FactTable";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { Tag } from "../../../../shared/components/Tag/Tag";
import { account } from "../../../../shared/mock-data/account";
import { formatDate } from "../../../../shared/formatters/formatDate";
import "../../styles/ProfileSection.css";

export const ProfileSection = () => (
  <section>
    <SectionHeading title="Profile" description="Your name and email come from your company sign-in." size="large" />
    <div className="profile-section-card">
      <div className="profile-section-banner" />
      <div className="profile-section-identity">
        <Avatar initials={account.initials} size="large" />
        <span className="profile-section-names">
          <span className="profile-section-name">{account.name}</span>
          <span className="profile-section-email">{account.email}</span>
        </span>
        <Tag label={account.role} tone="filled" />
      </div>
      <FactTable
        label="Profile details"
        items={[
          { term: "Name", value: account.name },
          { term: "Email address", value: account.email },
          { term: "Role", value: account.role },
          { term: "Joined on", value: formatDate(account.joinedOn) },
        ]}
      />
    </div>
  </section>
);
