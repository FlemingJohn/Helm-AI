import { HelmLogo } from "../../../../shared/components/HelmLogo/HelmLogo";
import { footerColumns } from "../../content/footerContent";
import "../../styles/SiteFooter.css";

export const SiteFooter = () => (
  <footer className="site-footer">
    <div className="site-footer-inner">
      <div className="site-footer-brand">
        <HelmLogo variant="header-dark" className="site-footer-logo" />
        <p className="site-footer-tagline">Agent studio for marine design and engineering.</p>
      </div>
      <div className="site-footer-columns">
        {footerColumns.map((column) => (
          <div key={column.title}>
            <p className="text-eyebrow site-footer-column-title">{column.title}</p>
            <ul className="site-footer-links">
              {column.links.map((link) => (
                <li key={link}>{link}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
    <p className="site-footer-legal">© 2026 Helm. Runs on Google Cloud.</p>
  </footer>
);
