import { useState, useRef } from "react";
import { PDFDocument } from "pdf-lib";
import { Rnd } from "react-rnd";

export default function ESignProPDF() {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfUrl, setPdfUrl] = useState("");

  const [signature, setSignature] = useState<string>("");
  const [textSign, setTextSign] = useState("");
  const [font, setFont] = useState("cursive");

  const [position, setPosition] = useState({ x: 100, y: 100 });
  const [size, setSize] = useState({ width: 180, height: 80 });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pdfContainerRef = useRef<HTMLDivElement>(null);

  const [drawing, setDrawing] = useState(false);

  // 📄 Upload
  const handlePDFUpload = (e: any) => {
    const file = e.target.files[0];
    if (file) {
      setPdfFile(file);
      setPdfUrl(URL.createObjectURL(file));
    }
  };

  // ✍️ DRAW
  const startDraw = (e: any) => {
    setDrawing(true);
    const ctx = canvasRef.current?.getContext("2d");
    ctx?.beginPath();
    ctx?.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
  };

  const draw = (e: any) => {
    if (!drawing) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) {
      ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
      ctx.strokeStyle = "#7c3aed";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  };

  const stopDraw = () => setDrawing(false);

  const saveDrawSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setSignature(canvas.toDataURL("image/png"));
  };

  // ✍️ TEXT SIGNATURE
  const generateTextSignature = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 400;
    canvas.height = 120;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    ctx.fillStyle = "#000";
    ctx.font = `40px ${font}`;
    ctx.fillText(textSign, 20, 70);

    setSignature(canvas.toDataURL("image/png"));
  };

  // 📥 DOWNLOAD
  const downloadPDF = async () => {
    if (!pdfFile || !signature || !pdfContainerRef.current) return;

    const pdfBytes = await pdfFile.arrayBuffer();
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const page = pdfDoc.getPages()[0];

    const png = await pdfDoc.embedPng(signature);

    const { width: pdfWidth, height: pdfHeight } = page.getSize();

    const container = pdfContainerRef.current;
    const rect = container.getBoundingClientRect();

    const scaleX = pdfWidth / rect.width;
    const scaleY = pdfHeight / rect.height;

    const pdfX = position.x * scaleX;
    const pdfY = pdfHeight - (position.y * scaleY) - (size.height * scaleY);

    page.drawImage(png, {
      x: pdfX,
      y: pdfY,
      width: size.width * scaleX,
      height: size.height * scaleY,
    });

    const finalPdf = await pdfDoc.save();

    const blob = new Blob([finalPdf as BlobPart], {
      type: "application/pdf",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "signed.pdf";
    link.click();
  };

  return (
    <div className="max-w-6xl mx-auto py-10 space-y-8">

      <h1 className="text-3xl font-bold">Sign PDF (Pro)</h1>

      {/* Upload */}
      <div className="glass-card p-6">
        <input type="file" accept="application/pdf" onChange={handlePDFUpload} />
      </div>

      {/* PDF Preview */}
      {pdfUrl && (
        <div
          ref={pdfContainerRef}
          className="relative border rounded-lg overflow-hidden"
        >
          <iframe src={pdfUrl} className="w-full h-[600px]" />

          {signature && (
            <Rnd
              size={size}
              position={position}
              onDragStop={(e, d) => setPosition({ x: d.x, y: d.y })}
              onResizeStop={(e, dir, ref, delta, pos) => {
                setSize({
                  width: parseInt(ref.style.width),
                  height: parseInt(ref.style.height),
                });
                setPosition(pos);
              }}
              bounds="parent"
            >
              <img src={signature} className="w-full h-full" />
            </Rnd>
          )}
        </div>
      )}

      {/* DRAW */}
      <div className="glass-card p-6 space-y-4">
        <h2 className="text-xl font-semibold">Draw Signature</h2>

        <canvas
          ref={canvasRef}
          width={500}
          height={150}
          className="border rounded bg-white"
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={stopDraw}
          onMouseLeave={stopDraw}
        />

        <button onClick={saveDrawSignature} className="btn-primary px-4 py-2">
          Use Drawn Signature
        </button>
      </div>

      {/* TEXT SIGN */}
      <div className="glass-card p-6 space-y-4">
        <h2 className="text-xl font-semibold">Type Signature</h2>

        <input
          placeholder="Enter your name"
          value={textSign}
          onChange={(e) => setTextSign(e.target.value)}
          className="border p-2 rounded w-full"
        />

        <select
          value={font}
          onChange={(e) => setFont(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option value="cursive">Cursive</option>
          <option value="serif">Serif</option>
          <option value="monospace">Monospace</option>
          <option value="fantasy">Fantasy</option>
        </select>

        <button onClick={generateTextSignature} className="btn-primary px-4 py-2">
          Generate Signature
        </button>
      </div>

      {/* Download */}
      <button onClick={downloadPDF} className="btn-primary px-6 py-3">
        Download Signed PDF
      </button>

    </div>
  );
}