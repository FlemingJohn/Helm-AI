import type { PromptSuggestion } from "../types/composer";

export const promptSuggestions: PromptSuggestion[] = [
  { id: "prompt-quote", label: "Quote this enquiry", prompt: "Draft a quotation for the hull renewal enquiry from Coastal Authority (sample)" },
  { id: "prompt-tenders", label: "Find tenders for tugs", prompt: "Show open tenders for harbour tug design closing this month" },
  { id: "prompt-check", label: "Check a midship section", prompt: "Check the midship section drawing against the hull rules" },
  { id: "prompt-summary", label: "Summarise this week", prompt: "Summarise quotes sent, tenders shortlisted and open findings this week" },
];
