import type { TemplateCategory } from "../interfaces/templates";

export const templateCategories: TemplateCategory[] = [
  {
    id: "quotation",
    label: "Quotations",
    iconName: "quotation",
    templates: [
      { title: "Enquiry to quotation", description: "Reads an enquiry email, prices each line from your rate sheet and drafts the quote.", toolIconNames: ["mail", "sheet"] },
      { title: "Refit and repair estimate", description: "Breaks a refit scope into steel, labour and drydock days, and prices each one.", toolIconNames: ["sheet", "drawing"] },
      { title: "Quotation revision", description: "Updates an old quote with this month's rates and shows every line that moved.", toolIconNames: ["sheet", "history"] },
      { title: "Steel weight takeoff", description: "Reads plate and section sizes from the drawings and totals the weight by block.", toolIconNames: ["drawing", "sheet"] },
      { title: "Margin review", description: "Checks a draft quote against your margin rules before it reaches sign-off.", toolIconNames: ["scale", "shield"] },
      { title: "Client follow-up", description: "Drafts a follow-up when a sent quote has had no reply after a week.", toolIconNames: ["mail"] },
    ],
  },
  {
    id: "tenders",
    label: "Tenders",
    iconName: "tender",
    templates: [
      { title: "Morning tender scan", description: "Reads the portals each morning and lists new tenders that fit your work.", toolIconNames: ["globe"] },
      { title: "Fit scoring", description: "Scores each tender by vessel type, value and deadline against your history.", toolIconNames: ["chart", "history"] },
      { title: "Bid document pack", description: "Gathers the company documents a tender asks for into one folder.", toolIconNames: ["folder"] },
      { title: "Clarification questions", description: "Reads the tender and drafts the questions to send before the deadline.", toolIconNames: ["book", "mail"] },
      { title: "Deadline watch", description: "Lists the tenders closing this week and what each one still needs.", toolIconNames: ["clock"] },
      { title: "Competitor notes", description: "Records who won past tenders and at what value, from published results.", toolIconNames: ["globe", "sheet"] },
    ],
  },
  {
    id: "rules",
    label: "Rule checks",
    iconName: "hull",
    templates: [
      { title: "Midship section check", description: "Checks plate thickness and stiffeners against the hull and structure rules.", toolIconNames: ["drawing", "book"] },
      { title: "Bulkhead check", description: "Checks bulkhead scantlings clause by clause and flags what fails.", toolIconNames: ["drawing", "book"] },
      { title: "Revision compare", description: "Compares two drawing revisions and lists what changed and why it matters.", toolIconNames: ["compare", "drawing"] },
      { title: "Class comment replies", description: "Drafts replies to class society comments with the clause behind each one.", toolIconNames: ["message", "book"] },
      { title: "Stability notes", description: "Collects the inputs a stability check needs from the general arrangement.", toolIconNames: ["drawing", "ruler"] },
      { title: "Findings report", description: "Turns a rule check into a report the naval architect can sign.", toolIconNames: ["shield"] },
    ],
  },
  {
    id: "operations",
    label: "Operations",
    iconName: "run",
    templates: [
      { title: "Weekly pipeline summary", description: "Sums up quotes sent, tenders found and checks done, for the Monday meeting.", toolIconNames: ["chart"] },
      { title: "Rate sheet refresh", description: "Reminds the right person when a rate sheet is more than a month old.", toolIconNames: ["sheet", "clock"] },
      { title: "Approval reminders", description: "Nudges approvers about drafts that have waited more than a day.", toolIconNames: ["shield", "message"] },
      { title: "Run cost report", description: "Shows what each workflow cost to run this month, by team.", toolIconNames: ["chart"] },
      { title: "Project archive", description: "Files the final quote, drawings and findings for each closed job.", toolIconNames: ["folder"] },
      { title: "New starter guide", description: "Builds a short guide to your rates and rules for a new estimator.", toolIconNames: ["book"] },
    ],
  },
];
