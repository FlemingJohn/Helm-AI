import { useCallback } from "react";

export const useDownloadFile = () =>
  useCallback((fileName: string, fileContent: string, fileType: string) => {
    const fileBlob = new Blob([fileContent], { type: fileType });
    const fileAddress = URL.createObjectURL(fileBlob);
    const downloadLink = document.createElement("a");
    downloadLink.href = fileAddress;
    downloadLink.download = fileName;
    downloadLink.click();
    URL.revokeObjectURL(fileAddress);
  }, []);
