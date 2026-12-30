import type { FilmSuggestion, FilmWorkflowCard } from "../interfaces/productFilm";

export const filmPromptText = "Price a blast and repaint for a 32 m patrol boat, with drydock days and a 12% margin.";

export const filmSuggestions: FilmSuggestion[] = [
  { label: "Quote a tug refit", iconName: "quotation" },
  { label: "Check a bulkhead drawing", iconName: "hull" },
  { label: "Revise with new steel rates", iconName: "retry" },
  { label: "Shortlist dredger tenders", iconName: "tender" },
];

export const filmWorkflows: FilmWorkflowCard[] = [
  { title: "Enquiry to quotation", description: "Reads the enquiry, prices each line from your rate sheet and drafts the quote.", iconName: "quotation", toolIconNames: ["mail", "sheet"] },
  { title: "Morning tender scan", description: "Reads the portals, scores each tender for fit and lists what closes soon.", iconName: "tender", toolIconNames: ["globe"] },
  { title: "Drawing rule check", description: "Checks a section drawing clause by clause and flags what fails.", iconName: "hull", toolIconNames: ["drawing", "book"] },
];
