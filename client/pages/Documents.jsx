import React from "react";
import {
  Search,
  MoreVertical,
  Eye,
  FileText,
  Clock,
  User,
  ExternalLink,
  SlidersHorizontal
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

import { StatusBadge } from "@/components/StatusBadge";
import { useNavigate } from "react-router-dom";

/* ---------------- MOCK DATA ---------------- */

const mockDocuments = [
  { id: "DOC-FR-2024-001", type: "Birth", language: "French", pageCount: 2, confidence: 98, status: "VERIFIED", qcAssigned: null, lastUpdated: "2024-05-20 10:30" },
  { id: "DOC-NL-2024-042", type: "Marriage", language: "Dutch", pageCount: 3, confidence: 85, status: "FLAGGED", qcAssigned: "Sarah J.", lastUpdated: "2024-05-20 09:15" },
  { id: "DOC-RU-2024-156", type: "Death", language: "Russian", pageCount: 1, confidence: 72, status: "LOW_CONFIDENCE", qcAssigned: "Mark R.", lastUpdated: "2024-05-19 16:45" },
  { id: "DOC-FR-2024-089", type: "Birth", language: "French", pageCount: 2, confidence: 92, status: "VERIFIED", qcAssigned: null, lastUpdated: "2024-05-19 14:20" },
  { id: "DOC-NL-2024-012", type: "Birth", language: "Dutch", pageCount: 1, confidence: 45, status: "MISSING", qcAssigned: "Sarah J.", lastUpdated: "2024-05-18 11:10" },
  { id: "DOC-RU-2024-007", type: "Marriage", language: "Russian", pageCount: 4, confidence: 96, status: "VERIFIED", qcAssigned: null, lastUpdated: "2024-05-18 08:30" },
  { id: "DOC-FR-2024-112", type: "Death", language: "French", pageCount: 2, confidence: 88, status: "FLAGGED", qcAssigned: "Emily T.", lastUpdated: "2024-05-17 16:05" },
  { id: "DOC-NL-2024-098", type: "Marriage", language: "Dutch", pageCount: 3, confidence: 94, status: "VERIFIED", qcAssigned: null, lastUpdated: "2024-05-17 13:45" }
];

/* ---------------- COMPONENT ---------------- */

export default function Documents() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Documents</h1>
          <p className="text-slate-500 text-sm">
            Browse and search through all processed civil records.
          </p>
        </div>
      </div>

      {/* TABLE CARD */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">

        {/* FILTERS */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 space-y-4">

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 w-1/3">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <Input
                  placeholder="Search Document ID..."
                  className="pl-9 bg-white border-slate-200 text-sm"
                />
              </div>
            </div>

            <Button variant="outline" size="sm" className="gap-2 text-slate-600">
              <SlidersHorizontal size={16} />
              Filters
            </Button>
          </div>

          {/* DROPDOWNS */}
          <div className="flex flex-wrap gap-4">

            <Select>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="birth">Birth</SelectItem>
                <SelectItem value="marriage">Marriage</SelectItem>
                <SelectItem value="death">Death</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="fr">French</SelectItem>
                <SelectItem value="nl">Dutch</SelectItem>
                <SelectItem value="ru">Russian</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="flagged">Flagged</SelectItem>
                <SelectItem value="low">Low Confidence</SelectItem>
                <SelectItem value="missing">Missing</SelectItem>
              </SelectContent>
            </Select>

          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-xs">Document ID</th>
                <th className="px-6 py-3 text-xs">Type</th>
                <th className="px-6 py-3 text-xs">Language</th>
                <th className="px-6 py-3 text-xs">Pages</th>
                <th className="px-6 py-3 text-xs">Confidence</th>
                <th className="px-6 py-3 text-xs">Status</th>
                <th className="px-6 py-3 text-xs">QC</th>
                <th className="px-6 py-3 text-xs text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {mockDocuments.map((doc) => (
                <tr
                  key={doc.id}
                  className="border-b hover:bg-slate-50 cursor-pointer"
                  onClick={() => navigate(`/documents/${doc.id}`)}
                >

                  <td className="px-6 py-4 flex items-center gap-2">
                    <FileText size={16} />
                    {doc.id}
                  </td>

                  <td className="px-6 py-4">{doc.type}</td>
                  <td className="px-6 py-4">{doc.language}</td>
                  <td className="px-6 py-4">{doc.pageCount}</td>

                  <td className="px-6 py-4">{doc.confidence}%</td>

                  <td className="px-6 py-4">
                    <StatusBadge status={doc.status} />
                  </td>

                  <td className="px-6 py-4">
                    {doc.qcAssigned ? (
                      <span className="flex items-center gap-1">
                        <User size={14} />
                        {doc.qcAssigned}
                      </span>
                    ) : (
                      "Unassigned"
                    )}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">

                      <Button size="icon" variant="ghost">
                        <Eye size={16} />
                      </Button>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="icon" variant="ghost">
                            <MoreVertical size={16} />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <ExternalLink size={14} className="mr-2" />
                            Open
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Clock size={14} className="mr-2" />
                            Audit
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

      </div>
    </div>
  );
}