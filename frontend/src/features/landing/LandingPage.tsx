import { AgentsSection } from "./components/AgentsSection/AgentsSection";
import { ClosingSection } from "./components/ClosingSection/ClosingSection";
import { FaqSection } from "./components/FaqSection/FaqSection";
import { HeroSection } from "./components/HeroSection/HeroSection";
import { IntegrationsSection } from "./components/IntegrationsSection/IntegrationsSection";
import { OperatingModelSection } from "./components/OperatingModelSection/OperatingModelSection";
import { PlatformSection } from "./components/PlatformSection/PlatformSection";
import { ProductFilmSection } from "./components/ProductFilmSection/ProductFilmSection";
import { RunDiagramSection } from "./components/RunDiagramSection/RunDiagramSection";
import { SecuritySection } from "./components/SecuritySection/SecuritySection";
import { SiteFooter } from "./components/SiteFooter/SiteFooter";
import { StatSection } from "./components/StatSection/StatSection";
import { StatementSection } from "./components/StatementSection/StatementSection";
import { TemplatesSection } from "./components/TemplatesSection/TemplatesSection";
import { TopNavigation } from "./components/TopNavigation/TopNavigation";
import "./styles/LandingPage.css";

export const LandingPage = () => (
  <div className="landing-page">
    <TopNavigation />
    <HeroSection />
    <ProductFilmSection />
    <StatementSection />
    <OperatingModelSection />
    <PlatformSection />
    <IntegrationsSection />
    <TemplatesSection />
    <RunDiagramSection />
    <AgentsSection />
    <SecuritySection />
    <StatSection />
    <FaqSection />
    <ClosingSection />
    <SiteFooter />
  </div>
);
