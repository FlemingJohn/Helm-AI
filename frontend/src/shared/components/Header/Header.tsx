import { Button } from "../Button/Button";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/Header.css";

export const Header = () => (
  <header className="studio-header">
    <label className="studio-header-search">
      <StudioIcon name="search" size={15} />
      <input type="search" placeholder="Search quotes, tenders, drawings..." aria-label="Search the studio" />
    </label>

    <div className="studio-header-actions">
      <Button variant="glass">
        <StudioIcon name="upload" size={15} />
        Upload rate sheet
      </Button>
      <span className="studio-header-avatar" aria-label="Signed in as Estimation team">
        ET
      </span>
    </div>
  </header>
);
