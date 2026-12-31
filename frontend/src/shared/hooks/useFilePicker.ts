import { useCallback } from "react";

export const useFilePicker = (onPick: (fileNames: string[]) => void, isMultiple = true) =>
  useCallback(() => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.multiple = isMultiple;
    fileInput.addEventListener("change", () => {
      const pickedFiles = Array.from(fileInput.files ?? []);
      if (pickedFiles.length > 0) {
        onPick(pickedFiles.map((pickedFile) => pickedFile.name));
      }
    });
    fileInput.click();
  }, [onPick, isMultiple]);
