import React from "react";
import { 
  Plus, 
  Search, 
  Filter, 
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

interface Export {
  id: string;
  batchId: string;
  format: "Excel (XLSX)";
  date: string;
  docCount: number;
  status: "Completed" | "Processing" | "Failed";
  size: string;
}

const mockExports: Export[] = [
  { id: "EXP-2024-001", batchId: "BCH-2024-001", format: "Excel (XLSX)", date: "2024-05-20 10:45", docCount: 450, status: "Completed", size: "2.4 MB" },
  { id: "EXP-2024-002", batchId: "BCH-2024-002", format: "Excel (XLSX)", date: "2024-05-20 09:30", docCount: 820, status: "Completed", size: "12.8 MB" },
  { id: "EXP-2024-004", batchId: "BCH-2024-003", format: "Excel (XLSX)", date: "2024-05-19 14:15", docCount: 120, status: "Processing", size: "--" },
  { id: "EXP-2024-006", batchId: "BCH-2024-002", format: "Excel (XLSX)", date: "2024-05-17 08:30", docCount: 820, status: "Failed", size: "0 KB" },
];

export default function Exports() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Batch Exports</h1>
          <p className="text-slate-500 text-sm italic font-medium">Download processed data in Excel format for further analysis.</p>
        </div>
        <Button className="bg-green-700 hover:bg-green-800 text-white gap-2 font-black uppercase tracking-[0.2em] text-[10px] h-10 px-6">
          <Plus size={16} />
          Generate Excel
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-lg">
            <FileSpreadsheet size={24} />
          </div>
          <div>
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Excel Files</h3>
            <p className="text-xl font-bold text-slate-900">1,245</p>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-slate-50 text-slate-600 rounded-lg">
            <Download size={24} />
          </div>
          <div>
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Downloads</h3>
            <p className="text-xl font-bold text-slate-900">8.4k</p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3 w-1/3">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <Input 
                placeholder="Filter by Export ID..." 
                className="pl-9 bg-white border-slate-200 text-xs font-bold uppercase tracking-widest focus-visible:ring-slate-400 h-9" 
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2 text-slate-600 font-bold uppercase tracking-widest text-[10px] h-9">
              <Calendar size={14} />
              Date Range
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Export ID</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Batch Reference</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Format</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">Volume</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Date Generated</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Size</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockExports.map((exp) => (
                <tr key={exp.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4 font-mono text-xs font-bold text-slate-900 tracking-tight">
                    {exp.id}
                  </td>
                  <td className="px-6 py-4 font-mono text-xs font-bold text-slate-500">
                    {exp.batchId}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <FileSpreadsheet size={16} className="text-green-600" />
                      <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">EXCEL (XLSX)</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center text-xs font-bold text-slate-900">
                    {exp.docCount} records
                  </td>
                  <td className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    {exp.date}
                  </td>
                  <td className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    {exp.size}
                  </td>
                  <td className="px-6 py-4">
                    {exp.status === "Completed" ? (
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 font-black uppercase tracking-widest text-[8px] gap-1 px-1.5 h-5">
                        <CheckCircle2 size={10} /> Completed
                      </Badge>
                    ) : exp.status === "Processing" ? (
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 font-black uppercase tracking-widest text-[8px] gap-1 px-1.5 h-5">
                        <Clock size={10} className="animate-spin" /> Processing
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 font-black uppercase tracking-widest text-[8px] gap-1 px-1.5 h-5">
                        <RefreshCw size={10} /> Failed
                      </Badge>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-green-600 disabled:opacity-20" disabled={exp.status !== "Completed"}>
                        <Download size={16} />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-slate-900">
                            <MoreVertical size={16} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="text-[10px] font-black uppercase tracking-widest">
                          <DropdownMenuItem className="gap-2 p-2">
                            <Eye size={14} />
                            Preview Records
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 p-2 text-red-600">
                            Delete History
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
