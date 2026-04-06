import { useState } from "react";
import PrivacyCleaner from "@/components/tools/privacy-cleaner/src/components/features/PrivacyCleaner";
import Encoder from "@/components/tools/privacy-cleaner/src/components/features/Encoder";
import Decoder from "@/components/tools/privacy-cleaner/src/components/features/Decoder";
import URLShortener from "@/components/tools/privacy-cleaner/src/components/features/URLShortener";
import PasswordRemover from "@/components/tools/privacy-cleaner/src/components/features/PasswordRemover";

export default function PrivacyTool() {
  const [active, setActive] = useState("privacy");

  const tabs = [
    { id: "privacy", label: "Cleaner" },
    { id: "encode", label: "Encode" },
    { id: "decode", label: "Decode" },
    { id: "url", label: "URL" },
    { id: "password", label: "Password" },
  ];

  return (
    <div className="max-w-5xl mx-auto">

      {/* Title */}
      <h1 className="text-3xl font-bold mb-6 text-center">
        Privacy Tools
      </h1>

      {/* Tabs */}
      <div className="flex justify-center gap-3 mb-6 flex-wrap">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              active === tab.id
                ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md"
    : "bg-gray-100 hover:bg-gray-200 text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-white dark:bg-[#0f172a] p-6 rounded-xl shadow">
        {active === "privacy" && <PrivacyCleaner />}
        {active === "encode" && <Encoder />}
        {active === "decode" && <Decoder />}
        {active === "url" && <URLShortener />}
        {active === "password" && <PasswordRemover />}
      </div>
    </div>
  );
}