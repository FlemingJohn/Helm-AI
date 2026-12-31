import type { ContextOption } from "../interfaces/chat";

export const contextOptions: ContextOption[] = [
  { id: "project-patrol-boat", iconName: "anchor", group: "Project", label: "Sample Patrol Boat 32" },
  { id: "project-harbour-tug", iconName: "anchor", group: "Project", label: "Sample Harbour Tug 24" },
  { id: "tender-harbour-tug", iconName: "tender", group: "Tender", label: "Design of a 24 m harbour tug" },
  { id: "check-midship-c", iconName: "hull", group: "Rule check", label: "Midship section rev C" },
  { id: "workflow-enquiry", iconName: "grid", group: "Workflow", label: "Enquiry to quote" },
  { id: "knowledge-rate-sheet", iconName: "book", group: "Knowledge", label: "Steel rate sheet" },
];
