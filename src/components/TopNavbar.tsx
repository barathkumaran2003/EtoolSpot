import { useLocation } from "wouter";

export default function TopNavbar() {
  const [, navigate] = useLocation();

  return (
    <div className="w-full border-b bg-white dark:bg-black px-6 py-4 flex items-center justify-between">
      <h1 className="font-bold text-xl cursor-pointer" onClick={() => navigate("/")}>
        Etoolspot
      </h1>

      <div className="flex gap-6 text-sm font-medium">
        <button onClick={() => navigate("/tool/qr")}>QR</button>
        <button onClick={() => navigate("/tool/barcode")}>Barcode</button>
        <button onClick={() => navigate("/tool/text")}>Text</button>
        <button onClick={() => navigate("/tool/privacy")}>Privacy</button>
      </div>
      
    </div>
  );
}