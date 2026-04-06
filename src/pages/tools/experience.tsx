import { useState } from "react";

export default function ExperienceCalculator() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [result, setResult] = useState("");

  const calculate = () => {
    const startDate = new Date(start);
    const endDate = new Date(end);

    let years = endDate.getFullYear() - startDate.getFullYear();
    let months = endDate.getMonth() - startDate.getMonth();

    if (months < 0) {
      years--;
      months += 12;
    }

    setResult(`${years} Years ${months} Months`);
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] flex flex-col items-center justify-center">

      <h1 className="text-3xl font-bold mb-2">Work Experience Calculator</h1>
      <p className="text-gray-500 mb-6">Calculate your experience easily</p>

      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md space-y-4">

        <input
          type="date"
          className="w-full border p-3 rounded-lg"
          onChange={(e) => setStart(e.target.value)}
        />

        <input
          type="date"
          className="w-full border p-3 rounded-lg"
          onChange={(e) => setEnd(e.target.value)}
        />

        <button
          onClick={calculate}
className="w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 text-white py-3 rounded-lg hover:from-indigo-600 hover:via-purple-600 hover:to-blue-600 shadow-lg"        >
          Calculate
        </button>

        {result && (
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg text-center">
            <p className="font-semibold">{result}</p>
          </div>
        )}

      </div>
    </div>
  );
}