import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, DownloadCloud, RefreshCw } from "lucide-react";

import ResultsTable from "@/components/ResultsTable";
import RulePreview from "@/components/RulePreview";
import ExplanationPanel from "@/components/ExplanationPanel";

// Mock configuration
const strictPolicy = {
  name: "University A (Strict)",
  requiredFields: ["gpa", "cgpa", "result_status"],
  rules: [
    "GPA must be between 0 and 10",
    "Result depends on subject grades",
    "CGPA deviation ≤ 1.0",
  ],
};

const lenientPolicy = {
  name: "University B (Lenient)",
  requiredFields: ["gpa", "result_status"],
  rules: ["GPA must be between 5 and 10", "CGPA deviation ≤ 2.0"],
};

// Mock results
const strictResults = [
  {
    field: "Student Name",
    value: "Naveen Kumar M E",
    status: "VERIFIED",
    reason: "Clear text match with confidence 98%",
  },
  {
    field: "GPA",
    value: "7.85",
    status: "VERIFIED",
    reason: "Within allowed range (0-10)",
  },
  {
    field: "CGPA",
    value: "6.10",
    status: "FLAGGED",
    reason: "Deviation exceeds threshold",
  },
  {
    field: "Result",
    value: "PASS",
    status: "FLAGGED",
    reason: "Subject inconsistency",
  },
];

const lenientResults = [
  {
    field: "Student Name",
    value: "Naveen Kumar M E",
    status: "VERIFIED",
    reason: "Clear text match",
  },
  {
    field: "GPA",
    value: "7.85",
    status: "VERIFIED",
    reason: "Within range",
  },
  {
    field: "CGPA",
    value: "6.10",
    status: "VERIFIED",
    reason: "Within threshold",
  },
  {
    field: "Result",
    value: "PASS",
    status: "FLAGGED",
    reason: "Subject inconsistency",
  },
];

export default function Results() {
  const navigate = useNavigate();
  const [selectedPolicy, setSelectedPolicy] = useState("strict");

  const mockResults =
    selectedPolicy === "strict" ? strictResults : lenientResults;

  const currentPolicy =
    selectedPolicy === "strict" ? strictPolicy : lenientPolicy;

  const flaggedCount = mockResults.filter(
    (r) => r.status === "FLAGGED"
  ).length;

  const verifiedCount = mockResults.filter(
    (r) => r.status === "VERIFIED"
  ).length;

  const explanations =
    selectedPolicy === "strict"
      ? [
          "CGPA deviation exceeds threshold",
          "Result has subject inconsistency",
        ]
      : ["Result has subject inconsistency"];

  const overallStatus =
    flaggedCount === 0 ? "All Clear" : "Review Required";

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      
      {/* Header */}
      <header className="border-b bg-white sticky top-0">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold">AuthDoc</span>
          </div>
          <span className="text-sm text-gray-600">Step 2 of 2</span>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-4 py-12">

        {/* Title */}
        <div className="mb-6 flex justify-between">
          <div>
            <h1 className="text-3xl font-bold">Verification Results</h1>
            <p className="text-gray-600">
              Document: semester_grades.pdf
            </p>
          </div>

          <div
            className={`px-4 py-2 rounded ${
              flaggedCount === 0
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {overallStatus}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="p-4 bg-white border rounded">
            <p>Total Fields</p>
            <h2>{mockResults.length}</h2>
          </div>

          <div className="p-4 bg-white border rounded">
            <p>Verified</p>
            <h2 className="text-green-600">{verifiedCount}</h2>
          </div>

          <div className="p-4 bg-white border rounded">
            <p>Flagged</p>
            <h2 className="text-yellow-600">{flaggedCount}</h2>
          </div>

          <div className="p-4 bg-white border rounded">
            <p>Accuracy</p>
            <h2>
              {Math.round(
                (verifiedCount / mockResults.length) * 100
              )}
              %
            </h2>
          </div>
        </div>

        {/* Table */}
        <ResultsTable results={mockResults} />

        {/* Explanation */}
        {flaggedCount > 0 && (
          <ExplanationPanel explanations={explanations} />
        )}

        {/* Policy Switch */}
        <div className="mt-6 border p-4 bg-white rounded">
          <button
            onClick={() => setSelectedPolicy("strict")}
            className={`mr-2 px-4 py-2 ${
              selectedPolicy === "strict"
                ? "bg-blue-600 text-white"
                : "bg-gray-100"
            }`}
          >
            Strict
          </button>

          <button
            onClick={() => setSelectedPolicy("lenient")}
            className={`px-4 py-2 ${
              selectedPolicy === "lenient"
                ? "bg-blue-600 text-white"
                : "bg-gray-100"
            }`}
          >
            Lenient
          </button>
        </div>

        {/* Rule Preview */}
        <div className="mt-6">
          <RulePreview
            requiredFields={currentPolicy.requiredFields}
            rules={currentPolicy.rules}
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-6">
          <button
            onClick={() => navigate("/upload")}
            className="border px-4 py-2 flex gap-2 items-center"
          >
            <RefreshCw size={16} />
            Upload Again
          </button>

          <button className="bg-blue-600 text-white px-4 py-2 flex gap-2 items-center">
            <DownloadCloud size={16} />
            Download
          </button>
        </div>
      </main>
    </div>
  );
}