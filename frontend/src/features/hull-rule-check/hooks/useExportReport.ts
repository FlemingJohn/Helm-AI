import { useCallback } from "react";
import { useDownloadFile } from "../../../shared/hooks/useDownloadFile";
import { useToast } from "../../../shared/hooks/useToast";
import type { ComplianceCheck } from "../../../shared/types/compliance";

const reportHeader = ["Item checked", "Result", "Severity", "Required", "On drawing", "Clause", "Suggestion"];

const quoteCell = (cellText: string) => `"${cellText.split('"').join('""')}"`;

export const useExportReport = (complianceCheck: ComplianceCheck | undefined) => {
  const downloadFile = useDownloadFile();
  const { showToast } = useToast();

  return useCallback(() => {
    if (!complianceCheck) {
      return;
    }
    const reportRows = complianceCheck.findings.map((finding) => [
      finding.itemChecked,
      finding.isPassing ? "Pass" : "Fail",
      finding.severity,
      finding.requiredValue,
      finding.actualValue,
      finding.clauseReference,
      finding.suggestion,
    ]);
    const reportLines = [reportHeader, ...reportRows].map((row) => row.map(quoteCell).join(","));
    const fileName = `${complianceCheck.documentName.split(".")[0]}-rule-check.csv`;
    downloadFile(fileName, reportLines.join("\n"), "text/csv");
    showToast({ tone: "success", title: "Report exported", description: fileName });
  }, [complianceCheck, downloadFile, showToast]);
};
