import { useState, useRef, useEffect } from "react";

const signatureFonts = [
  "Pacifico",
  "Great Vibes",
  "Allura",
  "Dancing Script",
  "Satisfy",
];

export default function ESignPro() {
  const [name, setName] = useState("");
  const [selectedSignature, setSelectedSignature] = useState("");
  const [saved, setSaved] = useState<string[]>([]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState(false);

  // Load saved signatures
  useEffect(() => {
    const data = localStorage.getItem("esigns");
    if (data) setSaved(JSON.parse(data));
  }, []);

  const saveSignature = (data: string) => {
    const updated = [...saved, data];
    setSaved(updated);
    localStorage.setItem("esigns", JSON.stringify(updated));
  };

  // 🎨 DRAW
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
      ctx.strokeStyle = "#6366f1";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  };

  const stopDraw = () => setDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  // 🎯 DOWNLOAD TRANSPARENT PNG
  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "signature.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  // 🎯 DOWNLOAD TEXT SIGNATURE
  const downloadTextSignature = (font: string) => {
    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 200;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = `60px "${font}"`;
    ctx.fillStyle = "#000";
    ctx.fillText(name || "Signature", 50, 120);

    const data = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = data;
    link.download = "signature.png";
    link.click();

    saveSignature(data);
  };

  return (
    <div className="max-w-6xl mx-auto py-10 space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold">E-Sign Generator</h1>
        <p className="text-gray-500">
          Create, draw and save your digital signature
        </p>
      </div>

      {/* TYPE SIGNATURE */}
      <div className="glass-card p-6 space-y-6">

        <input
          type="text"
          placeholder="Type your name..."
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-500"
          onChange={(e) => setName(e.target.value)}
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {signatureFonts.map((font) => (
            <div
              key={font}
              className={`p-4 border rounded-lg cursor-pointer hover:shadow transition ${
                selectedSignature === font ? "border-indigo-500" : ""
              }`}
              style={{ fontFamily: font }}
              onClick={() => setSelectedSignature(font)}
            >
              {name || "Your Signature"}
            </div>
          ))}
        </div>

        {selectedSignature && (
          <button
            onClick={() => downloadTextSignature(selectedSignature)}
            className="btn-primary px-6 py-2"
          >
            Download Selected Signature
          </button>
        )}
      </div>

      {/* DRAW SIGNATURE */}
      <div className="glass-card p-6 space-y-6">

        <h2 className="text-xl font-semibold">Draw Signature</h2>

        <canvas
          ref={canvasRef}
          width={600}
          height={200}
          className="border rounded-lg w-full bg-white"
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={stopDraw}
          onMouseLeave={stopDraw}
        />

        <div className="flex gap-4">
          <button onClick={clearCanvas} className="border px-4 py-2 rounded-lg">
            Clear
          </button>

          <button onClick={downloadCanvas} className="btn-primary px-4 py-2">
            Download Drawn Signature
          </button>
        </div>
      </div>

      {/* SAVED SIGNATURES */}
      {saved.length > 0 && (
        <div className="glass-card p-6 space-y-4">
          <h2 className="text-xl font-semibold">Saved Signatures</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {saved.map((sig, i) => (
              <img
                key={i}
                src={sig}
                className="border rounded-lg p-2 bg-white"
              />
            ))}
          </div>
        </div>
      )}

    </div>
  );
}