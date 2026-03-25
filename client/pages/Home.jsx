import React from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">

      {/* Header */}
      <header className="border-b border-gray-100 bg-white sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              AuthDoc
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-4xl mx-auto px-4 md:px-6 py-16 md:py-24">

        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            AuthDoc
          </h1>

          <p className="text-xl md:text-2xl text-blue-600 font-semibold mb-6">
            Verification-first document intelligence
          </p>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
            AuthDoc extracts and verifies academic documents using configurable rules.
          </p>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">

            <div className="p-6 bg-white border border-gray-200 rounded-lg">
              <div className="h-10 w-10 bg-blue-100 flex items-center justify-center mx-auto mb-3 rounded-lg">
                <span className="text-blue-600 font-bold">1</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Upload</h3>
              <p className="text-sm text-gray-600">
                Upload your academic document
              </p>
            </div>

            <div className="p-6 bg-white border border-gray-200 rounded-lg">
              <div className="h-10 w-10 bg-blue-100 flex items-center justify-center mx-auto mb-3 rounded-lg">
                <span className="text-blue-600 font-bold">2</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Extract</h3>
              <p className="text-sm text-gray-600">
                AI extracts data fields
              </p>
            </div>

            <div className="p-6 bg-white border border-gray-200 rounded-lg">
              <div className="h-10 w-10 bg-blue-100 flex items-center justify-center mx-auto mb-3 rounded-lg">
                <span className="text-blue-600 font-bold">3</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Verify</h3>
              <p className="text-sm text-gray-600">
                Rules-based verification
              </p>
            </div>

          </div>
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <button
            onClick={() => navigate("/upload")}
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            Upload Academic Document
          </button>
        </div>

        {/* Features */}
        <div className="mt-16 p-8 bg-white border border-gray-200 rounded-lg">
          <h2 className="text-lg font-semibold mb-6">Why AuthDoc?</h2>

          <div className="grid md:grid-cols-2 gap-6">

            {[
              "Verification-First Approach",
              "Configurable Rules",
              "Full Explainability",
              "Clean & Simple UI"
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="text-blue-600 font-bold">✓</div>
                <div>
                  <p className="font-medium">{item}</p>
                  <p className="text-sm text-gray-600">
                    High quality document processing
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t mt-16 text-center py-6 text-sm text-gray-600">
        AuthDoc — Automated Document Verification System
      </footer>

    </div>
  );
}