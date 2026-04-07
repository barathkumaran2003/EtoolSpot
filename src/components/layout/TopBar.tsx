import { useState } from "react";
import { useLocation } from "wouter";

export default function TopBar() {
  const [, navigate] = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full border-b bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <div
          className="text-xl font-bold cursor-pointer flex items-center gap-2"
          onClick={() => navigate("/")}
        >
          <span className="text-red-500">❤</span>
          <span>Etoolspot</span>
        </div>

        {/* MENU */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium relative">

          <button onClick={() => navigate("/tool/qr")}>QR</button>
          <button onClick={() => navigate("/tool/barcode")}>Barcode</button>

          {/* 🔥 DROPDOWN */}
          {/* <div
            className="relative"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <button className="flex items-center gap-1">
              Convert ▾
            </button>

            {open && (
              <div className="absolute top-10 left-0 w-[420px] bg-white shadow-xl rounded-xl p-6 grid grid-cols-2 gap-6 z-50">
 */}
                {/* LEFT */}
                {/* <div>
                  <p className="font-semibold mb-2">To PDF</p>

                  <div className="space-y-2">
                    <button onClick={() => navigate("/tool/text")}>
                      Text → PDF
                    </button>
                    <button>Image → PDF</button>
                    <button>HTML → PDF</button>
                  </div>
                </div> */}

                {/* RIGHT */}
                {/* <div>
                  <p className="font-semibold mb-2">From PDF</p>

                  <div className="space-y-2">
                    <button>PDF → Text</button>
                    <button>PDF → Image</button>
                  </div>
                </div>

              </div>
            )}
          </div> */}
          <button onClick={() => navigate("/tool/text")}>Text</button>
          <button onClick={() => navigate("/tool/privacy")}>Security</button>
          <button onClick={() => navigate("/tool/unlock")}>Unlock</button>
          <button onClick={() => navigate("/tool/gst")}>GST</button>
          <button onClick={() => navigate("/tool/experience")}>Experience</button>
          <button onClick={() => navigate("/tool/esign-pdf")}>E-Sign</button>

        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4 text-sm">
          <button onClick={() => navigate("/login")}>Login</button>
          <button
            onClick={() => navigate("/signup")}
            className="bg-red-500 text-white px-4 py-1.5 rounded-lg"
          >
            Sign up
          </button>
        </div>

      </div>
    </div>
  );
}