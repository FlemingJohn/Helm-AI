import type { ProjectDetail } from "../types/project";

export const projectDetails: ProjectDetail[] = [
  {
    projectId: "project-1",
    quotes: [
      { id: "quote-1", number: "Q-2026-014", title: "Hull plate renewal and repaint", totalInRupees: 2075856, status: "draft" },
      { id: "quote-2", number: "Q-2026-009", title: "Anode survey and replacement", totalInRupees: 186000, status: "approved" },
    ],
    tenders: [],
    ruleChecks: [{ id: "check-1", documentName: "midship-section-rev-c.pdf", failingCount: 3, passingCount: 2, status: "draft" }],
    activity: [
      { id: "activity-1", title: "Quote drafted", detail: "Q-2026-014 priced at ₹20,75,856", happenedOn: "2026-12-29", kind: "quote" },
      { id: "activity-2", title: "Rule check finished", detail: "3 failing findings on midship section rev C", happenedOn: "2026-12-28", kind: "check" },
      { id: "activity-3", title: "Enquiry received", detail: "From the procurement desk", happenedOn: "2026-12-27", kind: "note" },
    ],
  },
  {
    projectId: "project-2",
    quotes: [],
    tenders: [{ id: "tender-1", title: "Design of a 24 m harbour tug (sample)", closesOn: "2027-01-15", status: "shortlisted" }],
    ruleChecks: [],
    activity: [
      { id: "activity-1", title: "Tender shortlisted", detail: "Fit score 82", happenedOn: "2026-12-28", kind: "tender" },
      { id: "activity-2", title: "Tender found", detail: "On the sample tender portal", happenedOn: "2026-12-22", kind: "tender" },
    ],
  },
  {
    projectId: "project-3",
    quotes: [{ id: "quote-3", number: "Q-2026-011", title: "Basic design package", totalInRupees: 14700000, status: "waiting_for_approval" }],
    tenders: [{ id: "tender-3", title: "Basic design of a 40 m research vessel (sample)", closesOn: "2027-02-02", status: "bidding" }],
    ruleChecks: [
      { id: "check-2", documentName: "general-arrangement-rev-b.pdf", failingCount: 1, passingCount: 9, status: "approved" },
      { id: "check-3", documentName: "shell-expansion-rev-a.pdf", failingCount: 0, passingCount: 0, status: "draft" },
    ],
    activity: [
      { id: "activity-1", title: "Drawing upload failed", detail: "shell-expansion-rev-a.pdf is password protected", happenedOn: "2026-12-30", kind: "check" },
      { id: "activity-2", title: "Bid started", detail: "Basic design tender", happenedOn: "2026-12-24", kind: "tender" },
      { id: "activity-3", title: "General arrangement signed off", detail: "1 finding carried over", happenedOn: "2026-12-20", kind: "check" },
    ],
  },
];
