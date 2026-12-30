import type { AgentIllustrationProps } from "../../interfaces/agents";

const QuotationArt = () => (
  <g className="agent-art-stroke">
    <rect x="96" y="70" width="210" height="270" rx="10" className="agent-art-sheet" />
    <rect x="120" y="60" width="210" height="270" rx="10" className="agent-art-sheet agent-art-sheet-front" />
    <line x1="146" y1="104" x2="250" y2="104" className="agent-art-strong" />
    <line x1="146" y1="124" x2="214" y2="124" />
    <line x1="146" y1="164" x2="230" y2="164" />
    <line x1="270" y1="164" x2="304" y2="164" className="agent-art-strong" />
    <line x1="146" y1="190" x2="216" y2="190" />
    <line x1="270" y1="190" x2="304" y2="190" className="agent-art-strong" />
    <line x1="146" y1="216" x2="236" y2="216" />
    <line x1="270" y1="216" x2="304" y2="216" className="agent-art-strong" />
    <line x1="146" y1="252" x2="304" y2="252" />
    <line x1="230" y1="280" x2="304" y2="280" className="agent-art-strong" />
    <circle cx="310" cy="316" r="30" className="agent-art-badge" />
    <path d="M296 316l10 10 18-20" className="agent-art-strong" />
  </g>
);

const TenderArt = () => (
  <g className="agent-art-stroke">
    <rect x="80" y="70" width="250" height="250" rx="12" className="agent-art-sheet" />
    <line x1="104" y1="104" x2="190" y2="104" className="agent-art-strong" />
    <rect x="104" y="130" width="202" height="38" rx="6" />
    <rect x="104" y="180" width="202" height="38" rx="6" className="agent-art-highlight" />
    <rect x="104" y="230" width="202" height="38" rx="6" />
    <line x1="118" y1="149" x2="200" y2="149" />
    <line x1="118" y1="199" x2="220" y2="199" className="agent-art-strong" />
    <line x1="118" y1="249" x2="190" y2="249" />
    <circle cx="282" cy="199" r="7" className="agent-art-dot" />
    <circle cx="292" cy="268" r="44" className="agent-art-lens" />
    <line x1="324" y1="300" x2="356" y2="332" className="agent-art-handle" />
  </g>
);

const HullArt = () => (
  <g className="agent-art-stroke">
    <path d="M70 150h270" className="agent-art-strong" />
    <path d="M84 150c8 86 58 140 121 140s113-54 121-140" className="agent-art-strong" />
    <path d="M205 150v140" />
    <path d="M120 150v86" />
    <path d="M290 150v86" />
    <path d="M98 214h214" />
    <path d="M140 150c0 30 14 52 30 60" className="agent-art-faint" />
    <path d="M270 150c0 30-14 52-30 60" className="agent-art-faint" />
    <line x1="70" y1="330" x2="340" y2="330" />
    <line x1="70" y1="322" x2="70" y2="338" />
    <line x1="340" y1="322" x2="340" y2="338" />
    <line x1="205" y1="324" x2="205" y2="336" />
    <circle cx="290" cy="236" r="16" className="agent-art-alert" />
    <line x1="290" y1="228" x2="290" y2="238" className="agent-art-strong" />
    <line x1="290" y1="243" x2="290" y2="244" className="agent-art-strong" />
  </g>
);

export const AgentIllustration = ({ illustrationName }: AgentIllustrationProps) => (
  <svg className="agent-art" viewBox="0 0 410 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    {illustrationName === "quotation" ? <QuotationArt /> : null}
    {illustrationName === "tender" ? <TenderArt /> : null}
    {illustrationName === "hull" ? <HullArt /> : null}
  </svg>
);
