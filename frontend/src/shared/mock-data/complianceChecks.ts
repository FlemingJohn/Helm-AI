import type { ComplianceCheck } from "../types/compliance";

export const complianceChecks: ComplianceCheck[] = [
  {
    id: "check-1",
    vesselId: "vessel-1",
    documentName: "midship-section-rev-c.pdf",
    ruleBookName: "Class rule book, hull and structure (sample)",
    findings: [
      { id: "finding-1", itemChecked: "Bottom shell plate thickness", requiredValue: "8.0 mm", actualValue: "7.5 mm", clauseReference: "Section 3.2.1 (sample)", isPassing: false, severity: "major", suggestion: "Increase the bottom shell to 8 mm plate between frames 12 and 18.", drawingPoint: { x: 140, y: 214 } },
      { id: "finding-2", itemChecked: "Frame spacing", requiredValue: "600 mm or less", actualValue: "550 mm", clauseReference: "Section 3.4.2 (sample)", isPassing: true, severity: "minor", suggestion: "No change needed.", drawingPoint: { x: 262, y: 150 } },
      { id: "finding-3", itemChecked: "Keel plate width", requiredValue: "900 mm or more", actualValue: "950 mm", clauseReference: "Section 3.1.4 (sample)", isPassing: true, severity: "major", suggestion: "No change needed.", drawingPoint: { x: 200, y: 226 } },
      { id: "finding-4", itemChecked: "Side longitudinal section modulus", requiredValue: "112 cm³", actualValue: "104 cm³", clauseReference: "Section 4.3.2 (sample)", isPassing: false, severity: "critical", suggestion: "Use a 150 x 12 flat bar for the side longitudinals, or add a face plate.", drawingPoint: { x: 326, y: 120 } },
      { id: "finding-5", itemChecked: "Bulkhead stiffener spacing", requiredValue: "700 mm or less", actualValue: "720 mm", clauseReference: "Section 5.2.1 (sample)", isPassing: false, severity: "minor", suggestion: "Add one stiffener so the spacing drops to 650 mm.", drawingPoint: { x: 120, y: 110 } },
    ],
    status: "draft",
    checkedOn: "2026-12-28",
    signOffBy: "Naval Architect (sample)",
  },
];
