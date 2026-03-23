import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  Download, 
  Eye,
  FileText,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  ChevronRight,
  FileOutput,
  Layers,
  Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/StatusBadge";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { CivilRecordDocument, DocumentType } from "@shared/api";

const mockDocuments: CivilRecordDocument[] = [
  {
    id: "DOC-2024-001",
    batchId: "BCH-2024-001",
    documentType: "Birth",
    languageDetected: "French",
    confidenceScore: 98.5,
    status: "Verified",
    imageUrl: "/placeholder.svg",
    fields: []
  },
  {
    id: "DOC-2024-002",
    batchId: "BCH-2024-001",
    documentType: "Marriage",
    languageDetected: "Dutch",
    confidenceScore: 72.4,
    status: "Flagged",
    imageUrl: "/placeholder.svg",
    fields: []
  },
  {
    id: "DOC-2024-003",
    batchId: "BCH-2024-001",
    documentType: "Death",
    languageDetected: "French",
    confidenceScore: 99.1,
    status: "Verified",
    imageUrl: "/placeholder.svg",
    fields: []
  },
  {
    id: "DOC-2024-004",
    batchId: "BCH-2024-001",
    documentType: "Unknown",
    languageDetected: "Unknown",
    confidenceScore: 45.0,
    status: "Error",
    imageUrl: "/placeholder.svg",
    fields: []
  },
  {
    id: "DOC-2024-005",
    batchId: "BCH-2024-001",
    documentType: "Birth",
    languageDetected: "Dutch",
    confidenceScore: 15.0,
    status: "Missing",
    imageUrl: "/placeholder.svg",
    fields: []
  },
  {
    id: "DOC-2024-006",
    batchId: "BCH-2024-001",
    documentType: "Birth",
    languageDetected: "French",
    confidenceScore: 88.7,
    status: "Flagged",
    imageUrl: "/placeholder.svg",
    fields: []
  }
];

export default function BatchResults() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [filterFlagged, setFilterFlagged] = useState(false);
  const [schema, setSchema] = useState<string>("all");

  const filteredDocs = mockDocuments.filter(doc => {
    if (filterFlagged && doc.status !== "Flagged") return false;
    if (schema !== "all" && doc.documentType !== schema) return false;
    return true;
  });

  const stats = {
    total: mockDocuments.length,
    processed: mockDocuments.filter(d => d.status !== "Missing").length,
    verified: mockDocuments.filter(d => d.status === "Verified").length,
    flagged: mockDocuments.filter(d => d.status === "Flagged").length,
    missing: mockDocuments.filter(d => d.status === "Missing").length,
    error: mockDocuments.filter(d => d.status === "Error").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/batches")} className="text-slate-500">
            <ArrowLeft size={20} />
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-slate-900 font-mono">{id}</h1>
              <Badge className="bg-green-50 text-green-700 border-green-200">Processing Complete</Badge>
            </div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Uploaded May 15, 2024 • 450 Documents total</p>
          </div>
        </div>

        {/* Summary View */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <SummaryCard title="Total Docs" value={stats.total} icon={<Layers size={18} />} />
          <SummaryCard title="Processed" value={stats.processed} icon={<CheckCircle2 size={18} className="text-blue-500" />} />
          <SummaryCard title="Verified" value={stats.verified} icon={<CheckCircle2 size={18} className="text-green-500" />} />
          <SummaryCard title="Flagged" value={stats.flagged} icon={<AlertCircle size={18} className="text-amber-500" />} color="amber" />
          <SummaryCard title="Missing" value={stats.missing} icon={<HelpCircle size={18} className="text-slate-400" />} />
          <SummaryCard title="Errors" value={stats.error} icon={<AlertCircle size={18} className="text-red-500" />} color="red" />
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <Input 
              placeholder="Search Document ID..." 
              className="pl-9 bg-slate-50 border-slate-200 text-xs font-bold uppercase tracking-widest h-10" 
            />
          </div>
          <Select value={schema} onValueChange={setSchema}>
            <SelectTrigger className="w-40 h-10 text-[10px] font-bold uppercase tracking-widest border-slate-200">
              <SelectValue placeholder="Schema" />
            </SelectTrigger>
            <SelectContent className="text-[10px] font-bold uppercase tracking-widest">
              <SelectItem value="all">All Schemas</SelectItem>
              <SelectItem value="Birth">Birth Records</SelectItem>
              <SelectItem value="Marriage">Marriage Records</SelectItem>
              <SelectItem value="Death">Death Records</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            variant={filterFlagged ? "secondary" : "outline"} 
            size="sm" 
            className={cn(
              "h-10 px-4 gap-2 font-bold uppercase tracking-widest text-[10px]",
              filterFlagged && "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
            )}
            onClick={() => setFilterFlagged(!filterFlagged)}
          >
            <AlertCircle size={14} />
            Flagged Only
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-10 px-4 gap-2 font-bold uppercase tracking-widest text-[10px] border-slate-200 text-green-700 hover:bg-green-50">
            <Download size={14} />
            Excel Export (All)
          </Button>
          <Button className="h-10 px-4 gap-2 font-bold uppercase tracking-widest text-[10px] bg-slate-900">
            <FileOutput size={14} />
            Excel Export (Flagged)
          </Button>
        </div>
      </div>

      {/* Document Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Document ID</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Type</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Language</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Conf. Score</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDocs.map((doc) => (
                <tr 
                  key={doc.id} 
                  className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                  onClick={() => navigate(`/documents/${doc.id}`)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-100 text-slate-500 rounded border border-slate-200 group-hover:bg-white">
                        <FileText size={16} />
                      </div>
                      <span className="text-sm font-bold text-slate-900 font-mono tracking-tight">{doc.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className="bg-slate-50 text-[10px] font-bold uppercase tracking-tighter border-slate-200">
                      {doc.documentType}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-widest">
                    {doc.languageDetected}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            "h-full",
                            doc.confidenceScore > 90 ? "bg-green-500" : doc.confidenceScore > 70 ? "bg-amber-500" : "bg-red-500"
                          )}
                          style={{ width: `${doc.confidenceScore}%` }}
                        ></div>
                      </div>
                      <span className={cn(
                        "text-xs font-bold",
                        doc.confidenceScore > 90 ? "text-green-700" : doc.confidenceScore > 70 ? "text-amber-700" : "text-red-700"
                      )}>{doc.confidenceScore}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={doc.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" className="gap-2 font-bold uppercase tracking-widest text-[10px] text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                      Review
                      <ChevronRight size={14} />
                    </Button>
                  </td>
                </tr>
              ))}
              {filteredDocs.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-2 text-slate-400">
                      <Info size={32} />
                      <p className="text-sm font-bold uppercase tracking-widest">No documents found matching filters</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ title, value, icon, color }: { title: string, value: number, icon: React.ReactNode, color?: "amber" | "red" }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
      <div className="flex justify-between items-start mb-2">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{title}</span>
        {icon}
      </div>
      <p className={cn(
        "text-2xl font-bold tracking-tight",
        color === "amber" ? "text-amber-600" : color === "red" ? "text-red-600" : "text-slate-900"
      )}>{value}</p>
    </div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}
