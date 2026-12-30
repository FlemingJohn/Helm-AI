import type { AudienceSegment, HeadlineLine, PromptSuggestion } from "../interfaces/hero";

export const heroHeadlineLines: HeadlineLine[] = [
  { words: ["Quotes,", "tenders", "and", "hull", "checks,"], endsWithSignalStop: false },
  { words: ["run", "by", "agents", "you", "approve"], endsWithSignalStop: true },
];

export const promptSuggestions: PromptSuggestion[] = [
  { id: "quote", label: "Price a hull repaint", iconName: "quotation", promptText: "Price a blast and repaint for a 32 m patrol boat using this month's rate sheet" },
  { id: "tenders", label: "Find tug tenders", iconName: "search", promptText: "Show open tenders for harbour tug design closing in the next 30 days" },
  { id: "hull", label: "Check a midship section", iconName: "hull", promptText: "Check midship-section-rev-c.pdf against the hull and structure rules" },
  { id: "revise", label: "Revise an old quote", iconName: "retry", promptText: "Revise last month's dredger quote with the new steel rates" },
];

export const audienceSegments: AudienceSegment[] = [
  { label: "Shipyards", iconName: "anchor" },
  { label: "Naval architects", iconName: "ruler" },
  { label: "Design offices", iconName: "drawing" },
  { label: "Port authorities", iconName: "globe" },
  { label: "Offshore operators", iconName: "hull" },
];
