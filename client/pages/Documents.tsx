import React from "react";
import { 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  FileText,
  Clock,
  User,
  ExternalLink,
  SlidersHorizontal,
  ArrowUpDown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { StatusBadge, StatusType } from "@/components/StatusBadge";
import { useNavigate } from "react-router-dom";

interface DocumentRecord {
  id: string;
  type: "Birth" | "Marriage" | "Death";
  language: string;
  pageCount: number;
  confidence: number;
  status: StatusType;
  qcAssigned: string | null;
  lastUpdated: string;
}

const mockDocuments: DocumentRecord[] = [
  { id: "DOC-FR-2024-001", type: "Birth", language: "French", pageCount: 2, confidence: 98, status: "VERIFIED", qcAssigned: null, lastUpdated: "2024-05-20 10:30" },
  { id: "DOC-NL-2024-042", type: "Marriage", language: "Dutch", pageCount: 3, confidence: 85, status: "FLAGGED", qcAssigned: "Sarah J.", lastUpdated: "2024-05-20 09:15" },
  { id: "DOC-RU-2024-156", type: "Death", language: "Russian", pageCount: 1, confidence: 72, status: "LOW_CONFIDENCE", qcAssigned: "Mark R.", lastUpdated: "2024-05-19 16:45" },
  { id: "DOC-FR-2024-089", type: "Birth", language: "French", pageCount: 2, confidence: 92, status: "VERIFIED", qcAssigned: null, lastUpdated: "2024-05-19 14:20" },
  { id: "DOC-NL-2024-012", type: "Birth", language: "Dutch", pageCount: 1, confidence: 45, status: "MISSING", qcAssigned: "Sarah J.", lastUpdated: "2024-05-18 11:10" },
  { id: "DOC-RU-2024-007", type: "Marriage", language: "Russian", pageCount: 4, confidence: 96, status: "VERIFIED", qcAssigned: null, lastUpdated: "2024-05-18 08:30" },
  { id: "DOC-FR-2024-112", type: "Death", language: "French", pageCount: 2, confidence: 88, status: "FLAGGED", qcAssigned: "Emily T.", lastUpdated: "2024-05-17 16:05" },
  { id: "DOC-NL-2024-098", type: "Marriage", language: "Dutch", pageCount: 3, confidence: 94, status: "VERIFIED", qcAssigned: null, lastUpdated: "2024-05-17 13:45" },
];

export default function Documents() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Documents</h1>
          <p className="text-slate-500 text-sm">Browse and search through all processed civil records.</p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 w-1/3">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <Input 
                  placeholder="Search Document ID..." 
                  className="pl-9 bg-white border-slate-200 text-sm focus-visible:ring-slate-400" 
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2 text-slate-600 font-medium">
                <SlidersHorizontal size={16} />
                Advanced Filters
              </Button>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 pt-2">
            <div className="flex flex-col gap-1.5 min-w-[160px]">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Document Type</span>
              <Select>
                <SelectTrigger className="bg-white text-sm h-9">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="birth">Birth Certificate</SelectItem>
                  <SelectItem value="marriage">Marriage License</SelectItem>
                  <SelectItem value="death">Death Certificate</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5 min-w-[160px]">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Language</span>
              <Select>
                <SelectTrigger className="bg-white text-sm h-9">
                  <SelectValue placeholder="All Languages" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Languages</SelectItem>
                  <SelectItem value="fr">French</SelectItem>
                  <SelectItem value="nl">Dutch</SelectItem>
                  <SelectItem value="ru">Russian</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5 min-w-[160px]">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Status</span>
              <Select>
                <SelectTrigger className="bg-white text-sm h-9">
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="flagged">Flagged</SelectItem>
                  <SelectItem value="low-conf">Low Confidence</SelectItem>
                  <SelectItem value="missing">Missing</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5 min-w-[160px]">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Confidence Threshold</span>
              <div className="flex items-center gap-2 h-9 px-3 bg-white border border-slate-200 rounded-md">
                <Input type="range" className="w-full h-1.5" />
                <span className="text-xs font-bold text-slate-900 min-w-[24px]">80%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Document ID</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Language</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Pages</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Confidence</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">QC Assigned</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockDocuments.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/80 transition-colors group cursor-pointer" onClick={() => navigate(`/documents/${doc.id}`)}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-100 text-slate-600 rounded-lg group-hover:bg-white transition-colors">
                        <FileText size={16} />
                      </div>
                      <span className="text-sm font-bold text-slate-900 uppercase tracking-tight font-mono">{doc.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-slate-700">{doc.type}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-slate-600">{doc.language}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-slate-900">{doc.pageCount}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${doc.confidence > 90 ? "bg-green-500" : doc.confidence > 70 ? "bg-amber-500" : "bg-red-500"}`}
                          style={{ width: `${doc.confidence}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-bold text-slate-900">{doc.confidence}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={doc.status} size="sm" />
                  </td>
                  <td className="px-6 py-4">
                    {doc.qcAssigned ? (
                      <div className="flex items-center gap-1.5">
                        <User size={14} className="text-slate-400" />
                        <span className="text-sm font-medium text-slate-600">{doc.qcAssigned}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400 italic">Unassigned</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-slate-900">
                        <Eye size={16} />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-slate-900">
                            <MoreVertical size={16} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="gap-2">
                            <ExternalLink size={14} />
                            Open Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <Clock size={14} />
                            View Audit Trail
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between">
          <p className="text-xs text-slate-500 font-medium font-sans uppercase tracking-wider">Showing 1 to 8 of 1,240 documents</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled className="text-xs font-bold uppercase tracking-tight">Previous</Button>
            <Button variant="outline" size="sm" className="text-xs font-bold uppercase tracking-tight">Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
