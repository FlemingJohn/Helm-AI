import { AgentsSection } from "./components/AgentsSection/AgentsSection";
import { ClosingSection } from "./components/ClosingSection/ClosingSection";
import { FaqSection } from "./components/FaqSection/FaqSection";
import { HeroSection } from "./components/HeroSection/HeroSection";
import { OperatingModelSection } from "./components/OperatingModelSection/OperatingModelSection";
import { RunDiagramSection } from "./components/RunDiagramSection/RunDiagramSection";
import { SiteFooter } from "./components/SiteFooter/SiteFooter";
import { StatementSection } from "./components/StatementSection/StatementSection";
import { TopNavigation } from "./components/TopNavigation/TopNavigation";
import "./styles/LandingPage.css";

export const LandingPage = () => (
  <div className="landing-page">
    <TopNavigation />
    <HeroSection />
    <StatementSection />
    <OperatingModelSection />
    <AgentsSection />
    <RunDiagramSection />
    <FaqSection />
    <ClosingSection />
    <SiteFooter />
  </div>
);
