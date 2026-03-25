import React from "react";
import {
  Plus,
  Search,
  MoreVertical,
  Download,
  Eye,
  Calendar,
  FileSpreadsheet,
  CheckCircle2,
  RefreshCw,
  Clock
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

/* ------------------------------------------------------------------ */
/* Mock Data */
/* ------------------------------------------------------------------ */

const mockExports = [
  { id: "EXP-2024-001", batchId: "BCH-2024-001", format: "Excel (XLSX)", date: "2024-05-20 10:45", docCount: 450, status: "Completed", size: "2.4 MB" },
  { id: "EXP-2024-002", batchId: "BCH-2024-002", format: "Excel (XLSX)", date: "2024-05-20 09:30", docCount: 820, status: "Completed", size: "12.8 MB" },
  { id: "EXP-2024-004", batchId: "BCH-2024-003", format: "Excel (XLSX)", date: "2024-05-19 14:15", docCount: 120, status: "Processing", size: "--" },
  { id: "EXP-2024-006", batchId: "BCH-2024-002", format: "Excel (XLSX)", date: "2024-05-17 08:30", docCount: 820, status: "Failed", size: "0 KB" }
];

/* ------------------------------------------------------------------ */
/* Component */
/* ------------------------------------------------------------------ */

const Exports = () => {
  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Batch Exports</h1>
          <p className="text-slate-500 text-sm italic">
            Download processed data in Excel format for further analysis.
          </p>
        </div>

        <Button className="bg-green-700 hover:bg-green-800 text-white gap-2">
          <Plus size={16} />
          Generate Excel
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-xl p-6 flex items-center gap-4">
          <FileSpreadsheet className="text-green-600" size={24} />
          <div>
            <p className="text-xs text-slate-400 uppercase">Excel Files</p>
            <p className="text-xl font-bold">1,245</p>
          </div>
        </div>

        <div className="bg-white border rounded-xl p-6 flex items-center gap-4">
          <Download className="text-slate-600" size={24} />
          <div>
            <p className="text-xs text-slate-400 uppercase">Downloads</p>
            <p className="text-xl font-bold">8.4k</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border rounded-xl overflow-hidden">

        {/* Search */}
        <div className="p-4 border-b flex justify-between">
          <div className="relative w-1/3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <Input placeholder="Filter by Export ID..." className="pl-9" />
          </div>

          <Button variant="outline" size="sm" className="gap-2">
            <Calendar size={14} />
            Date Range
          </Button>
        </div>

        <table className="w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-xs">Export ID</th>
              <th className="px-6 py-3 text-xs">Batch</th>
              <th className="px-6 py-3 text-xs">Format</th>
              <th className="px-6 py-3 text-xs text-center">Volume</th>
              <th className="px-6 py-3 text-xs">Date</th>
              <th className="px-6 py-3 text-xs">Size</th>
              <th className="px-6 py-3 text-xs">Status</th>
              <th className="px-6 py-3 text-xs text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {mockExports.map((exp) => (
              <tr key={exp.id} className="hover:bg-slate-50">

                <td className="px-6 py-4 font-mono text-sm">{exp.id}</td>
                <td className="px-6 py-4">{exp.batchId}</td>

                <td className="px-6 py-4 flex items-center gap-2">
                  <FileSpreadsheet size={16} className="text-green-600" />
                  {exp.format}
                </td>

                <td className="px-6 py-4 text-center">
                  {exp.docCount} records
                </td>

                <td className="px-6 py-4">{exp.date}</td>
                <td className="px-6 py-4">{exp.size}</td>

                <td className="px-6 py-4">
                  {exp.status === "Completed" && (
                    <Badge className="bg-green-100 text-green-700">
                      <CheckCircle2 size={12} /> Completed
                    </Badge>
                  )}

                  {exp.status === "Processing" && (
                    <Badge className="bg-blue-100 text-blue-700">
                      <Clock size={12} className="animate-spin" /> Processing
                    </Badge>
                  )}

                  {exp.status === "Failed" && (
                    <Badge className="bg-red-100 text-red-700">
                      <RefreshCw size={12} /> Failed
                    </Badge>
                  )}
                </td>

                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">

                    <Button
                      size="icon"
                      variant="ghost"
                      disabled={exp.status !== "Completed"}
                    >
                      <Download size={16} />
                    </Button>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost">
                          <MoreVertical size={16} />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye size={14} />
                          Preview
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          Delete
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
  );
};

export default Exports;