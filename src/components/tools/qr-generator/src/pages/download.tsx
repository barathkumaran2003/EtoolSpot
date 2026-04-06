import { useEffect } from "react";
import { useLocation } from "wouter";

export default function DownloadPage() {
  const [location] = useLocation();

  // extract file url
  const params = new URLSearchParams(location.split("?")[1]);
  const fileUrl = params.get("file");

  useEffect(() => {
    if (fileUrl) {
      const link = document.createElement("a");
      link.href = fileUrl;
      link.download = "";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }, [fileUrl]);

  return (
    <div className="flex items-center justify-center h-screen text-center">
      <div>
        <h2 className="text-xl font-semibold mb-2">Downloading...</h2>
        <p className="text-muted-foreground">Your file will download automatically</p>
      </div>
    </div>
  );
}