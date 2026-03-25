import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Search, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/StatusBadge";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

const mockDocuments = [
  {
    id: "DOC-1",
    documentType: "Birth",
    confidenceScore: 98,
    status: "Verified",
  },
  {
    id: "DOC-2",
    documentType: "Marriage",
    confidenceScore: 70,
    status: "Flagged",
  }
];

export default function BatchResults() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [filterFlagged, setFilterFlagged] = useState(false);

  const filteredDocs = mockDocuments.filter(doc =>
    filterFlagged ? doc.status === "Flagged" : true
  );

  return (
    <div>
      <h2>{id}</h2>

      <Button onClick={() => setFilterFlagged(!filterFlagged)}>
        <AlertCircle size={14} /> Flagged Only
      </Button>

      <table className="w-full border mt-4">
        <thead>
          <tr>
            <th>ID</th>
            <th>Type</th>
            <th>Score</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredDocs.map(doc => (
            <tr key={doc.id} onClick={() => navigate(`/documents/${doc.id}`)}>
              <td>{doc.id}</td>
              <td>{doc.documentType}</td>
              <td>{doc.confidenceScore}%</td>
              <td><StatusBadge status={doc.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}