import { useState } from "react";
import axios from "axios";

export default function DevMasterTool() {
  const [tab, setTab] = useState<
    "api" | "json" | "jwt" | "validator" | "pojo" | "endpoint"
  >("api");

  // ================= API =================
  const [url, setUrl] = useState("");
  const [method, setMethod] = useState("GET");
  const [headers, setHeaders] = useState("");
  const [body, setBody] = useState("");
  const [response, setResponse] = useState("");

  const sendRequest = async () => {
    try {
      const parsedHeaders = headers ? JSON.parse(headers) : {};

      const res = await axios({
        url,
        method,
        headers: parsedHeaders,
        data: body ? JSON.parse(body) : undefined,
      });

      setResponse(JSON.stringify(res.data, null, 2));
    } catch (err: any) {
      setResponse("❌ " + err.message);
    }
  };

  // ================= JSON =================
  const [jsonInput, setJsonInput] = useState("");
  const [jsonOutput, setJsonOutput] = useState("");
  const [language, setLanguage] = useState<"java" | "python">("java");

  const validateJSON = () => {
    try {
      JSON.parse(jsonInput);
      setJsonOutput("✅ Valid JSON");
    } catch (e: any) {
      setJsonOutput("❌ " + e.message);
    }
  };

  const beautifyJSON = () => {
    try {
      setJsonOutput(JSON.stringify(JSON.parse(jsonInput), null, 2));
    } catch {
      setJsonOutput("❌ Invalid JSON");
    }
  };
  const downloadFile = () => {
  const blob = new Blob([jsonOutput], { type: "text/plain" });
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = language === "java" ? "Root.java" : "root.py";

  link.click();
};

  const minifyJSON = () => {
    try {
      setJsonOutput(JSON.stringify(JSON.parse(jsonInput)));
    } catch {
      setJsonOutput("❌ Invalid JSON");
    }
  };

  // ================= JWT =================
  const [token, setToken] = useState("");
  const [decoded, setDecoded] = useState("");

  const decodeJWT = () => {
    try {
      const parts = token.split(".");
      const header = JSON.parse(atob(parts[0]));
      const payload = JSON.parse(atob(parts[1]));

      setDecoded(
        `HEADER:\n${JSON.stringify(header, null, 2)}\n\nPAYLOAD:\n${JSON.stringify(payload, null, 2)}`
      );
    } catch {
      setDecoded("❌ Invalid Token");
    }
  };

  // ================= POJO =================
  const generatePojo = () => {
  try {
    const obj = JSON.parse(jsonInput);

    let result = "";

    // ================= JAVA =================
    if (language === "java") {
      result += "import java.util.*;\n\n";
      result += "public class Root {\n\n";

      // Fields
      Object.keys(obj).forEach((key) => {
        const val = obj[key];
        const type = typeof val;

        if (type === "number") result += `  private int ${key};\n`;
        else if (type === "string") result += `  private String ${key};\n`;
        else if (type === "boolean") result += `  private boolean ${key};\n`;
        else if (Array.isArray(val))
          result += `  private List<Object> ${key};\n`;
        else result += `  private Object ${key};\n`;
      });

      // Default Constructor
      result += "\n  public Root() {}\n\n";

      // Parameterized Constructor
      result += "  public Root(";
      result += Object.keys(obj)
        .map((key) => {
          const val = obj[key];
          const type = typeof val;
          if (type === "number") return `int ${key}`;
          if (type === "string") return `String ${key}`;
          if (type === "boolean") return `boolean ${key}`;
          if (Array.isArray(val)) return `List<Object> ${key}`;
          return `Object ${key}`;
        })
        .join(", ");
      result += ") {\n";

      Object.keys(obj).forEach((key) => {
        result += `    this.${key} = ${key};\n`;
      });

      result += "  }\n\n";

      // Getters & Setters
      Object.keys(obj).forEach((key) => {
        const val = obj[key];
        let type = "Object";

        if (typeof val === "number") type = "int";
        else if (typeof val === "string") type = "String";
        else if (typeof val === "boolean") type = "boolean";
        else if (Array.isArray(val)) type = "List<Object>";

        const cap = key.charAt(0).toUpperCase() + key.slice(1);

        // Getter
        result += `  public ${type} get${cap}() {\n    return ${key};\n  }\n\n`;

        // Setter
        result += `  public void set${cap}(${type} ${key}) {\n    this.${key} = ${key};\n  }\n\n`;
      });

      result += "}";
    }

    // ================= PYTHON =================
    else {
      result += "class Root:\n\n";

      // Constructor
      result += "    def __init__(self";
      Object.keys(obj).forEach((key) => {
        result += `, ${key}=None`;
      });
      result += "):\n";

      Object.keys(obj).forEach((key) => {
        result += `        self.${key} = ${key}\n`;
      });

      result += "\n";

      // Getters & Setters
      Object.keys(obj).forEach((key) => {
        // Getter
        result += `    def get_${key}(self):\n        return self.${key}\n\n`;

        // Setter
        result += `    def set_${key}(self, ${key}):\n        self.${key} = ${key}\n\n`;
      });
    }

    setJsonOutput(result);
  } catch {
    setJsonOutput("❌ Invalid JSON");
  }
};

  // ================= ENDPOINT =================
  const explainEndpoint = () => {
    try {
      const u = new URL(jsonInput);

      const result = `
Protocol : ${u.protocol}
Host     : ${u.hostname}
Port     : ${u.port || "default"}
Path     : ${u.pathname}
Query    : ${u.search || "None"}
`;

      setJsonOutput(result);
    } catch {
      setJsonOutput("❌ Invalid URL");
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] p-6">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-center mb-6">
        🚀 Developer Master Tool
      </h1>

      {/* TABS */}
      <div className="flex justify-center mb-6">
        <div className="flex bg-gray-200 p-1 rounded-xl flex-wrap">

          {["api","json","jwt","pojo","endpoint"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t as any)}
              className={`px-5 py-2 m-1 rounded-lg capitalize ${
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

      {/* ================= API ================= */}
      {tab === "api" && (
        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white p-6 rounded-xl shadow space-y-4">

            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="border p-2 rounded w-full"
            >
              <option>GET</option>
              <option>POST</option>
              <option>PUT</option>
              <option>DELETE</option>
            </select>

            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Enter API URL"
              className="border p-3 rounded w-full"
            />

            <textarea
              value={headers}
              onChange={(e) => setHeaders(e.target.value)}
              placeholder="Headers (JSON)"
              className="border p-3 rounded w-full h-24"
            />

            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Body (JSON)"
              className="border p-3 rounded w-full h-32"
            />

            <button
              onClick={sendRequest}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 rounded-lg"
            >
              Send Request
            </button>

          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <pre className="bg-gray-100 p-4 rounded-lg text-sm overflow-auto">
              {response || "Response here"}
            </pre>
          </div>

        </div>
      )}

      {/* ================= JSON / VALIDATOR / POJO / ENDPOINT ================= */}
      {(tab === "json" ||
        tab === "validator" ||
        tab === "pojo" ||
        tab === "endpoint") && (
        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white p-6 rounded-xl shadow space-y-4">

            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder={
                tab === "endpoint"
                  ? "Enter URL..."
                  : "Paste JSON..."
              }
              className="border p-3 rounded w-full h-64 font-mono"
            />

            {tab === "json" && (
              <div className="grid grid-cols-3 gap-2">
                <button onClick={validateJSON} className="btn-primary py-2">
                  Validate
                </button>
                <button onClick={beautifyJSON} className="btn-primary py-2">
                  Beautify
                </button>
                <button onClick={minifyJSON} className="btn-primary py-2">
                  Minify
                </button>
              </div>
            )}

            {tab === "validator" && (
              <button onClick={validateJSON} className="btn-primary w-full py-2">
                Validate JSON
              </button>
            )}

           {tab === "pojo" && (
  <div className="space-y-2">

    <div className="flex gap-2">
      <button
        onClick={() => setLanguage("java")}
        className={`px-3 py-1 rounded ${language === "java" ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white" : "bg-gray-200"}`}
      >
        Java
      </button>

      <button
        onClick={() => setLanguage("python")}
        className={`px-3 py-1 rounded ${language === "python" ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white" : "bg-gray-200"}`}
      >
        Python
      </button>
    </div>

    <button onClick={generatePojo} className="btn-primary w-full py-2">
      Generate POJO
    </button>

    <button
      onClick={downloadFile}
     className="btn-primary w-full py-2"
    >
      Download File
    </button>

  </div>
)}

            {tab === "endpoint" && (
              <button onClick={explainEndpoint} className="btn-primary w-full py-2">
                Explain URL
              </button>
            )}

          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <pre className="bg-gray-100 p-4 rounded-lg text-sm whitespace-pre-wrap">
              {jsonOutput || "Output here"}
            </pre>
          </div>

        </div>
      )}

      {/* ================= JWT ================= */}
      {tab === "jwt" && (
        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white p-6 rounded-xl shadow space-y-4">

            <textarea
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Paste JWT token"
              className="border p-3 rounded w-full h-40"
            />

            <button
              onClick={decodeJWT}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 rounded-lg"
            >
              Decode Token
            </button>

          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <pre className="bg-gray-100 p-4 rounded-lg text-sm whitespace-pre-wrap">
              {decoded || "Decoded here"}
            </pre>
          </div>

        </div>
      )}

    </div>
  );
}