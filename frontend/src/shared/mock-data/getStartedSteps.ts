import type { GetStartedStep } from "../types/getStarted";

export const getStartedSteps: GetStartedStep[] = [
  { id: "step-mail", title: "Connect company mail", description: "So enquiries start a quote by themselves.", isDone: true },
  { id: "step-rates", title: "Upload a rate sheet", description: "Prices come from your own rates.", isDone: true },
  { id: "step-rules", title: "Add a rule book", description: "Rule checks quote the clause behind each finding.", isDone: false },
  { id: "step-run", title: "Run a workflow", description: "Try Enquiry to quote on a past enquiry.", isDone: false },
];
