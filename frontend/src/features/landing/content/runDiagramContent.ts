import type { RunDiagramNode, RunLifecycleStep } from "../interfaces/runDiagram";

export const runDiagramNodes: RunDiagramNode[] = [
  {
    id: "trigger",
    category: "Trigger",
    categoryIconName: "play",
    iconName: "mail",
    title: "Enquiry received",
    subtitle: "Runs when mail arrives",
    rows: [
      { label: "Starts from", value: "Email" },
      { label: "Files", value: "2 attached" },
    ],
    hasLeftPort: false,
    hasRightPort: true,
    hasBottomPort: false,
  },
  {
    id: "read",
    category: "Agent",
    categoryIconName: "spark",
    iconName: "quotation",
    title: "Read the enquiry",
    subtitle: "Pulls out the scope",
    rows: [
      { label: "Model", value: "Balanced" },
      { label: "Output", value: "Scope list" },
    ],
    hasLeftPort: true,
    hasRightPort: true,
    hasBottomPort: true,
  },
  {
    id: "price",
    category: "Agent",
    categoryIconName: "spark",
    iconName: "sheet",
    title: "Price each line",
    subtitle: "Uses your rate sheet",
    rows: [
      { label: "Rate sheet", value: "December" },
      { label: "Lines", value: "14" },
    ],
    hasLeftPort: true,
    hasRightPort: true,
    hasBottomPort: false,
  },
  {
    id: "check",
    category: "Condition",
    categoryIconName: "compare",
    iconName: "scale",
    title: "Within your rules?",
    subtitle: "Margin and rule checks",
    rows: [
      { label: "Margin", value: "10% or more" },
      { label: "Checks", value: "6" },
    ],
    hasLeftPort: true,
    hasRightPort: true,
    hasBottomPort: true,
  },
  {
    id: "approve",
    category: "Action",
    categoryIconName: "shield",
    iconName: "user",
    title: "Approval gate",
    subtitle: "Waits for a person",
    rows: [
      { label: "Approver", value: "Commercial head" },
      { label: "Then", value: "Send quote" },
    ],
    hasLeftPort: true,
    hasRightPort: false,
    hasBottomPort: false,
  },
];

export const runLifecycleSteps: RunLifecycleStep[] = [
  { numberLabel: "01", title: "Start", description: "An enquiry, a new tender or an uploaded drawing starts the run.", linkedNodeId: "trigger" },
  { numberLabel: "02", title: "Read", description: "An agent reads the files and writes down the scope it found.", linkedNodeId: "read" },
  { numberLabel: "03", title: "Price", description: "Each line is priced from your own rate sheet, with the source kept.", linkedNodeId: "price" },
  { numberLabel: "04", title: "Check", description: "The draft is checked against your margin and rules, and redone if it fails.", linkedNodeId: "check" },
  { numberLabel: "05", title: "Sign off", description: "A named person approves it before anything leaves the office.", linkedNodeId: "approve" },
];
