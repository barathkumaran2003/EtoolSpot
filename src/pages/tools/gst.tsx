import { useState, useEffect, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function GSTCalculator() {
  const [amount, setAmount] = useState<number>(0);
  const [gst, setGst] = useState<number>(18);
  const [mode, setMode] = useState<"exclusive" | "inclusive">("exclusive");
  const [result, setResult] = useState<any>(null);

  const invoiceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!amount) return;

    let baseAmount = amount;
    let gstAmount = 0;

    if (mode === "exclusive") {
      gstAmount = (amount * gst) / 100;
    } else {
      baseAmount = (amount * 100) / (100 + gst);
      gstAmount = amount - baseAmount;
    }

    const cgst = gstAmount / 2;
    const sgst = gstAmount / 2;
    const total = baseAmount + gstAmount;

    setResult({ baseAmount, gstAmount, cgst, sgst, total });
  }, [amount, gst, mode]);

  // 🔥 EXPORT PDF
  const downloadPDF = async () => {
    if (!invoiceRef.current) return;

    const canvas = await html2canvas(invoiceRef.current);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF();
    pdf.addImage(imgData, "PNG", 10, 10, 190, 0);
    pdf.save("gst-invoice.pdf");
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col items-center justify-center px-4">

      {/* TITLE */}
      <h1 className="text-4xl font-bold mb-3 text-center">
        GST Calculator
      </h1>

      <p className="text-gray-500 mb-8 text-center">
        Generate GST invoice and download as PDF
      </p>

      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-3xl">

        {/* TOGGLE */}
        <div className="flex justify-center mb-6">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setMode("exclusive")}
              className={`px-5 py-2 rounded-lg ${
  mode === "exclusive"
    ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 text-white shadow-md"
    : ""
}`}
            >
              Exclusive
            </button>

            <button
              onClick={() => setMode("inclusive")}
              className={`px-5 py-2 rounded-lg ${
                mode === "inclusive" ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 text-white" : ""
              }`}
            >
              Inclusive
            </button>
          </div>
        </div>

        {/* INPUTS */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <input
            type="number"
            placeholder="Enter Amount"
            className="border p-3 rounded-lg"
            onChange={(e) => setAmount(Number(e.target.value))}
          />

          <select
            className="border p-3 rounded-lg"
            onChange={(e) => setGst(Number(e.target.value))}
          >
            <option value={5}>5%</option>
            <option value={12}>12%</option>
            <option value={18}>18%</option>
            <option value={28}>28%</option>
          </select>
        </div>

        {/* INVOICE UI */}
        {result && (
          <div
            ref={invoiceRef}
            className="bg-gray-50 border rounded-xl p-6 space-y-4"
          >
            <h2 className="text-xl font-semibold text-center">
              GST Invoice
            </h2>

            <div className="flex justify-between">
              <span>Base Amount</span>
              <span>₹{result.baseAmount.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-red-500">
              <span>Total GST</span>
              <span>₹{result.gstAmount.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>CGST</span>
              <span>₹{result.cgst.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>SGST</span>
              <span>₹{result.sgst.toFixed(2)}</span>
            </div>

            <hr />

            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-green-600">
                ₹{result.total.toFixed(2)}
              </span>
            </div>
          </div>
        )}

        {/* DOWNLOAD BUTTON */}
        {result && (
          <button
            onClick={downloadPDF}
            className="mt-6 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 text-white py-3 rounded-lg hover:from-indigo-600 hover:via-purple-600 hover:to-blue-600"
          >
            Download Invoice PDF
          </button>
        )}
      </div>
    </div>
  );
}