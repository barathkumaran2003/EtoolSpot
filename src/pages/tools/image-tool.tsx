import { useState, useRef } from "react";
import axios from "axios";

export default function ImagePro() {
  const [tab, setTab] = useState<"remove" | "convert" | "enhance">("remove");

  const [file, setFile] = useState<File | null>(null);
  const [original, setOriginal] = useState("");
  const [processed, setProcessed] = useState("");
  const [loading, setLoading] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // 🔥 Upload (Drag + Select)
  const handleUpload = (e: any) => {
    const f = e.target.files[0];
    if (!f) return;

    setFile(f);
    setOriginal(URL.createObjectURL(f));
    setProcessed("");
  };

  // 🔥 REMOVE BG
  const removeBG = async () => {
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("image_file", file);

    try {
      const res = await axios.post(
        "https://api.remove.bg/v1.0/removebg",
        formData,
        {
          headers: {
            "X-Api-Key": "FXSjwcf9HLkUcXYeQMpR281u",
          },
          responseType: "blob",
        }
      );

      const url = URL.createObjectURL(res.data);
      setProcessed(url);
    } catch (err) {
      alert("❌ API failed");
    }

    setLoading(false);
  };

  // 🔁 CONVERT
  const convert = (type: string) => {
  const img = new Image();
  img.src = processed || original;

  img.onload = () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = img.width;
    canvas.height = img.height;

    ctx?.drawImage(img, 0, 0);

    let mime = "image/png";

    if (type === "jpg" || type === "jpeg") mime = "image/jpeg";

    if (type === "svg") {
      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="${img.width}" height="${img.height}">
          <image href="${processed || original}" width="100%" height="100%"/>
        </svg>
      `;

      const blob = new Blob([svg], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "image.svg";
      link.click();
      return;
    }

    const data = canvas.toDataURL(mime);

    const link = document.createElement("a");
    link.href = data;
    link.download = `image.${type}`;
    link.click();
  };
};

  // 🎨 CHANGE BACKGROUND COLOR
  const applyBackground = (color: string) => {
    const img = new Image();
    img.src = processed;

    img.onload = () => {
      const canvas = canvasRef.current!;
      const ctx = canvas.getContext("2d");

      canvas.width = img.width;
      canvas.height = img.height;

      ctx!.fillStyle = color;
      ctx!.fillRect(0, 0, canvas.width, canvas.height);

      ctx!.drawImage(img, 0, 0);

      setProcessed(canvas.toDataURL());
    };
  };

  // 🎯 DOWNLOAD HD
  const download = () => {
    const link = document.createElement("a");
    link.href = processed || original;
    link.download = "image.png";
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] p-6">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-center mb-6">
        Image Studio Pro
      </h1>

      {/* 🔥 TABS */}
      <div className="flex justify-center mb-6">
        <div className="flex bg-gray-200 p-1 rounded-xl">

          {["remove", "convert", "enhance"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t as any)}
              className={`px-5 py-2 rounded-lg capitalize ${
                tab === t
                  ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
                  : ""
              }`}
            >
              {t}
            </button>
          ))}

        </div>
      </div>

      {/* MAIN */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* LEFT */}
        <div className="bg-white p-6 rounded-xl shadow space-y-4">

<div
  onDrop={(e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) {
      setFile(f);
      setOriginal(URL.createObjectURL(f));
      setProcessed("");
    }
  }}
  onDragOver={(e) => e.preventDefault()}
  className="border-2 border-dashed border-gray-300 rounded-xl p-10 text-center cursor-pointer hover:border-indigo-500 transition"
>
  <p className="text-gray-500 mb-2">
    Drag & drop your file here
  </p>
  <p className="text-sm text-gray-400">
    or click to browse
  </p>

  <input
    type="file"
    onChange={handleUpload}
    className="hidden"
    id="fileInput"
  />

  <label
    htmlFor="fileInput"
    className="block mt-4 text-indigo-500 cursor-pointer"
  >
    Choose File
  </label>
</div>

{file && (
  <p className="text-green-500 text-sm">
    ✅ File uploaded successfully
  </p>
)}
          {/* REMOVE */}
          {tab === "remove" && (
            <button
              onClick={removeBG}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 rounded-lg"
            >
              {loading ? "Processing..." : "Remove Background"}
            </button>
          )}

          {/* CONVERT */}
          {tab === "convert" && (
  <div className="grid grid-cols-2 gap-3">
    <button onClick={() => convert("png")} className="btn-primary">
      PNG
    </button>
    <button onClick={() => convert("jpg")} className="btn-primary">
      JPG
    </button>
    <button onClick={() => convert("jpeg")} className="btn-primary">
      JPEG
    </button>
    <button onClick={() => convert("svg")} className="btn-primary">
      SVG
    </button>
  </div>
)}
          {/* ENHANCE */}
          {tab === "enhance" && processed && (
            <>
              <h3 className="font-semibold">Background</h3>

              <div className="flex gap-2">
                <button onClick={() => applyBackground("#ffffff")} className="border px-3 py-1">White</button>
                <button onClick={() => applyBackground("#0f172a")} className="border px-3 py-1">Dark</button>
                <button onClick={() => applyBackground("#6366f1")} className="border px-3 py-1">Purple</button>
              </div>

              <h3 className="font-semibold mt-4">Overlay</h3>

              <div className="flex gap-2">
                <button className="border px-3 py-1">Add Frame</button>
                <button className="border px-3 py-1">Add Shirt</button>
                <button className="border px-3 py-1">Add Tie</button>
              </div>
            </>
          )}

          {/* DOWNLOAD */}
          {(processed || original) && (
            <button
              onClick={download}
              className="w-full bg-green-500 text-white py-2 rounded-lg"
            >
              Download Image
            </button>
          )}

        </div>

        {/* RIGHT PREVIEW */}
        <div className="bg-white p-6 rounded-xl shadow flex items-center justify-center">

          {!original && <p>Upload image to preview</p>}

          {original && !processed && (
            <img src={original} className="max-h-[400px]" />
          )}

          {processed && (
            <img src={processed} className="max-h-[400px]" />
          )}

        </div>

      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}