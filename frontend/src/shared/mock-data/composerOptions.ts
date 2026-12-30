import type { ComposerModeOption, EffortOption, ModelOption } from "../types/composer";

export const composerModes: ComposerModeOption[] = [
  { value: "auto", label: "Auto", description: "Runs every step and stops only at approvals" },
  { value: "plan_first", label: "Plan first", description: "Shows the plan and waits for your go-ahead" },
  { value: "manual", label: "Manual", description: "Waits for you after every step" },
];

export const modelOptions: ModelOption[] = [
  { id: "gemini-pro", label: "Gemini 2.5 Pro", provider: "Vertex AI" },
  { id: "gemini-flash", label: "Gemini 2.5 Flash", provider: "Vertex AI" },
  { id: "claude-sonnet", label: "Claude Sonnet", provider: "Vertex AI" },
];

export const effortOptions: EffortOption[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];
