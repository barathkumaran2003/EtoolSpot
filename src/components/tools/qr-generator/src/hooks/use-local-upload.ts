import { useCallback, useState } from "react";

interface LocalUploadSuccess {
  dataUrl: string;
  file: File;
}

interface UseLocalUploadOptions {
  onSuccess?: (result: LocalUploadSuccess) => void;
  onError?: (error: Error) => void;
}

export function useLocalUpload({ onSuccess, onError }: UseLocalUploadOptions = {}) {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const uploadFile = useCallback(
    async (file: File) => {
      setIsUploading(true);
      setProgress(0);

      try {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();

          reader.onprogress = (event) => {
            if (!event.lengthComputable) return;
            setProgress(Math.min(99, Math.round((event.loaded / event.total) * 100)));
          };

          reader.onload = () => {
            const result = reader.result;
            if (typeof result !== "string") {
              reject(new Error("Failed to read the selected file."));
              return;
            }
            resolve(result);
          };

          reader.onerror = () => {
            reject(reader.error ?? new Error("Failed to read the selected file."));
          };

          reader.readAsDataURL(file);
        });

        const result = { dataUrl, file };
        setProgress(100);
        onSuccess?.(result);
        return result;
      } catch (error) {
        const uploadError = error instanceof Error ? error : new Error("File processing failed.");
        onError?.(uploadError);
        throw uploadError;
      } finally {
        window.setTimeout(() => {
          setIsUploading(false);
          setProgress(0);
        }, 200);
      }
    },
    [onError, onSuccess]
  );

  return {
    uploadFile,
    isUploading,
    progress,
  };
}
