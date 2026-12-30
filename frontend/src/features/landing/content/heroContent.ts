import type { PromptSuggestion } from "../interfaces/hero";

export const promptSuggestions: PromptSuggestion[] = [
  { id: "quote", label: "Price a hull repaint", promptText: "Price a blast and repaint for a 32 m patrol boat using this month's rate sheet" },
  { id: "tenders", label: "Find tug tenders", promptText: "Show open tenders for harbour tug design closing in the next 30 days" },
  { id: "hull", label: "Check a midship section", promptText: "Check midship-section-rev-c.pdf against the hull and structure rules" },
];
