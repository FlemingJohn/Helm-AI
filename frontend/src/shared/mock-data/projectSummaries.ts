import type { ProjectSummary } from "../types/project";

export const projectStages = ["Enquiry", "Quote", "Design", "Class approval", "Delivered"];

export const projectSummaries: ProjectSummary[] = [
  {
    id: "project-1",
    vesselId: "vessel-1",
    stage: "Repair quote",
    stageIndex: 1,
    nextStep: "Quote Q-2026-014 waits for the Commercial Head",
    quotationCount: 2,
    tenderCount: 0,
    ruleCheckCount: 1,
    openFindingCount: 3,
    valueInRupees: 2075856,
    memberNames: ["Sample User", "Commercial Head", "Naval Architect"],
    updatedOn: "2026-12-29",
  },
  {
    id: "project-2",
    vesselId: "vessel-2",
    stage: "Bid",
    stageIndex: 0,
    nextStep: "Tender documents are 2 of 3 ready, closes 15 Jan",
    quotationCount: 0,
    tenderCount: 1,
    ruleCheckCount: 0,
    openFindingCount: 0,
    valueInRupees: 4500000,
    memberNames: ["Sample User", "Estimation team"],
    updatedOn: "2026-12-28",
  },
  {
    id: "project-3",
    vesselId: "vessel-3",
    stage: "Basic design",
    stageIndex: 2,
    nextStep: "Shell expansion drawing failed to open, upload it again",
    quotationCount: 1,
    tenderCount: 1,
    ruleCheckCount: 2,
    openFindingCount: 1,
    valueInRupees: 14700000,
    memberNames: ["Sample User", "Naval Architect", "Estimation team", "Commercial Head"],
    updatedOn: "2026-12-24",
  },
];
