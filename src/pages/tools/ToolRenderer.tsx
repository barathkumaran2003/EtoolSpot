import { useRoute } from "wouter";

// ✅ IMPORT CLEAN COMPONENTS ONLY
import QRPreview from "@/components/tools/qr-generator/src/pages/generate";
// import {PrivacyCleaner} from "@/components/tools/privacy-cleaner/src/components/features/PrivacyCleaner";
import ContentUpload from "@/components/tools/content-to-text/src/pages/upload";
import PrivacyTool from "@/tools/privacy";
// ⚠️ TEMP FIX for barcode
import BarcodeGenerate from "@/components/tools/barcode-generator/src/pages/Generate";

export default function ToolRenderer() {
  const [match, params] = useRoute("/tool/:toolName");

  if (!match) return null;

  const { toolName } = params;

  switch (toolName) {
    case "qr":
      return <QRPreview />;

    case "barcode":
      return <BarcodeGenerate />;

    case "text":
      return <ContentUpload />;

   case "privacy":
  return <PrivacyTool />;

    default:
      return <div className="p-10">Tool not found</div>;
  }
}