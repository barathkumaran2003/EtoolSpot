import { useState } from "react";
import { PDFDocument } from "pdf-lib";

export default function UnlockPDF() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = (e: any) => {
    const f = e.target.files[0];
    if (f) setFile(f);
  };

  const unlockPDF = async () => {
    if (!file) return;

    setLoading(true);

    try {
      const bytes = await file.arrayBuffer();

      // 🔥 ignoreEncryption = KEY FEATURE
      const pdfDoc = await PDFDocument.load(bytes, {
        ignoreEncryption: true,
      });

      const newPdf = await pdfDoc.save();

      const blob = new Blob([newPdf as BlobPart], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "unlocked.pdf";
      link.click();
    } catch (err) {
      alert("❌ Cannot unlock this PDF (may be fully encrypted)");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto py-16 text-center space-y-6">

      <h1 className="text-3xl font-bold">Unlock PDF</h1>
      <p className="text-gray-500">
        Remove restrictions like copy, edit, and print
      </p>

      <div className="glass-card p-6 space-y-4">
        <input type="file" accept="application/pdf" onChange={handleUpload} />

        <button
          onClick={unlockPDF}
          className="btn-primary w-full py-3"
        >
          {loading ? "Processing..." : "Unlock PDF"}
        </button>
      </div>
    </div>
  );
}