import { useParams, useNavigate } from "react-router-dom";
import { CheckCircle, ChevronLeft } from "lucide-react";
import ResultsTable from "@/components/ResultsTable";
import RulePreview from "@/components/RulePreview";
import ExplanationPanel from "@/components/ExplanationPanel";

// Mock configuration for University A (Strict)
const strictPolicy = {
  name: "University A (Strict)",
  requiredFields: ["gpa", "cgpa", "result_status"],
  rules: [
    "GPA must be between 0 and 10",
    "Result depends on subject grades",
    "CGPA deviation ≤ 1.0",
  ],
};

// Mock candidate data
const candidateDataMap = {
  "1": {
    name: "Naveen Kumar M E",
    results: [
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
        reason: "Subject inconsistency detected",
      },
    ],
    explanations: [
      "CGPA exceeds threshold deviation",
      "Result flagged due to subject failure",
    ],
  },

  "2": {
    name: "Priya Sharma",
    results: [
      {
        field: "Student Name",
        value: "Priya Sharma",
        status: "VERIFIED",
        reason: "Matched with high confidence",
      },
      {
        field: "GPA",
        value: "8.42",
        status: "VERIFIED",
        reason: "Valid range",
      },
    ],
    explanations: [],
  },
};

export default function VerifyCandidate() {
  const { candidateId } = useParams();
  const navigate = useNavigate();

  // ❌ If candidate not found
  if (!candidateId || !candidateDataMap[candidateId]) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">
            Candidate Not Found
          </h1>
          <button
            onClick={() => navigate("/batch-results")}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  const candidate = candidateDataMap[candidateId];
  const results = candidate.results;
  const explanations = candidate.explanations;

  const flaggedCount = results.filter(r => r.status === "FLAGGED").length;
  const verifiedCount = results.filter(r => r.status === "VERIFIED").length;

  const overallStatus = flaggedCount === 0 ? "All Clear" : "Review Required";

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-5xl mx-auto p-4 flex items-center gap-3">
          <button onClick={() => navigate("/batch-results")}>
            <ChevronLeft />
          </button>

          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <CheckCircle className="text-blue-600" />
            <span className="font-bold">AuthDoc</span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto p-6">

        {/* Title */}
        <div className="mb-6 flex justify-between">
          <div>
            <h1 className="text-3xl font-bold">{candidate.name}</h1>
            <p className="text-gray-600">Verification Results</p>
          </div>

          <div className="px-4 py-2 bg-yellow-100 rounded">
            {overallStatus}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-white border rounded">
            <p>Total</p>
            <h2>{results.length}</h2>
          </div>

          <div className="p-4 bg-white border rounded">
            <p>Verified</p>
            <h2 className="text-green-600">{verifiedCount}</h2>
          </div>

          <div className="p-4 bg-white border rounded">
            <p>Flagged</p>
            <h2 className="text-yellow-600">{flaggedCount}</h2>
          </div>
        </div>

        {/* Table */}
        <ResultsTable results={results} />

        {/* Explanation */}
        {flaggedCount > 0 && (
          <ExplanationPanel explanations={explanations} />
        )}

        {/* Rules */}
        <RulePreview
          requiredFields={strictPolicy.requiredFields}
          rules={strictPolicy.rules}
        />

        {/* Back */}
        <button
          onClick={() => navigate("/batch-results")}
          className="mt-6 px-6 py-2 border rounded"
        >
          Back to Results
        </button>
      </main>
    </div>
  );
}