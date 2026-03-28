import React, { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Download,
  Eye,
  FileArchive,
  FileOutput,
  Calendar,
  Layers,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import UploadComponent from "@/components/UploadComponent";
import { StatusBadge } from "@/components/StatusBadge";
import { useNavigate } from "react-router-dom";
import { Progress } from "@/components/ui/progress";

const mockBatches = [
  {
    id: "BCH-2024-001",
    uploadDate: "2024-05-15 10:30",
    totalDocuments: 450,
    status: "Completed",
    progress: 100,
    processed: 450,
    verified: 442,
    flagged: 8,
    missing: 0,
    errors: 0
  },
  {
    id: "BCH-2024-002",
    uploadDate: "2024-05-16 14:15",
    totalDocuments: 820,
    status: "Completed",
    progress: 100,
    processed: 820,
    verified: 783,
    flagged: 37,
    missing: 0,
    errors: 0
  },
  {
    id: "BCH-2024-003",
    uploadDate: "2024-05-17 09:45",
    totalDocuments: 120,
    status: "Processing",
    progress: 65,
    processed: 78,
    verified: 60,
    flagged: 18,
    missing: 0,
    errors: 0
  },
  {
    id: "BCH-2024-004",
    uploadDate: "2024-05-18 11:20",
    totalDocuments: 340,
    status: "Queued",
    progress: 0,
    processed: 0,
    verified: 0,
    flagged: 0,
    missing: 0,
    errors: 0
  },
];

export default function Batches() {
  const navigate = useNavigate();
  const [isUploading, setIsUploading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const handleUpload = (files) => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setShowUploadModal(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-end border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 font-sans tracking-tight">
            Batch Management
          </h1>
          <p className="text-slate-500 text-sm mt-1 uppercase font-bold tracking-widest text-[10px]">
            Civil Record Digitization Workflow
          </p>
        </div>

        <Dialog open={showUploadModal} onOpenChange={setShowUploadModal}>
          <DialogTrigger asChild>
            <Button className="bg-slate-900 hover:bg-slate-800 text-white gap-2 font-bold uppercase tracking-widest text-[10px] h-10 px-6">
              <Plus size={16} strokeWidth={3} />
              Create New Batch
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-xl p-0 overflow-hidden">
            <DialogHeader className="p-6 pb-0">
              <DialogTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <FileArchive className="text-slate-400" />
                Upload ZIP Bundle
              </DialogTitle>
            </DialogHeader>

            <div className="p-6">
              <UploadComponent onUpload={handleUpload} isLoading={isUploading} />

              {isUploading && (
                <div className="mt-6 space-y-4">
                  <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-600">
                    <span>Uploading artifacts...</span>
                    <span>45%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-900 transition-all duration-500"
                      style={{ width: "45%" }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* ACTIVE PROCESSING */}
      {mockBatches.some(
        (b) => b.status === "Processing" || b.status === "Queued"
      ) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockBatches
            .filter(
              (b) => b.status === "Processing" || b.status === "Queued"
            )
            .map((batch) => (
              <div
                key={batch.id}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                      <Loader2 className="animate-spin" size={20} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 font-mono tracking-tight">
                        {batch.id}
                      </h3>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Status: {batch.status}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={batch.status} size="sm" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    <span>Progress</span>
                    <span>{batch.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 transition-all duration-500"
                      style={{ width: `${batch.progress}%` }}
                    ></div>
                  </div>
                  <p className="text-[10px] text-slate-400 italic">
                    Estimated time remaining: 12 minutes
                  </p>
                </div>
              </div>
            ))}
        </div>
      )}

      {/* TABLE */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3 w-1/3">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <Input
                placeholder="Filter by Batch ID..."
                className="pl-9 bg-white border-slate-200 text-xs font-bold uppercase tracking-widest focus-visible:ring-slate-400 h-9"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2 text-slate-600 font-bold uppercase tracking-widest text-[10px] h-9">
              <Filter size={14} />
              Filters
            </Button>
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
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Batch ID</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Upload Date</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Volume</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Quality Metrics</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {mockBatches.map((batch) => (
                <tr
                  key={batch.id}
                  className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                  onClick={() => navigate(`/batches/${batch.id}`)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-100 text-slate-600 rounded-lg group-hover:bg-white transition-colors">
                        <Layers size={16} />
                      </div>
                      <span className="text-sm font-bold text-slate-900 font-mono tracking-tight">
                        {batch.id}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-xs text-slate-500 font-bold">
                    {batch.uploadDate}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      <FileArchive size={14} className="text-slate-400" />
                      {batch.totalDocuments}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <StatusBadge status={batch.status} />
                  </td>

                  {/* QUALITY METRICS BAR */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1.5 min-w-[140px]">
                      <div className="flex justify-between text-[9px] font-bold uppercase tracking-widest">
                        <span className="text-green-600">{batch.verified} Verified</span>
                        <span className="text-amber-600">{batch.flagged} Flagged</span>
                      </div>

                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden flex">
                        <div
                          className="h-full bg-green-500"
                          style={{
                            width: `${(batch.verified / batch.totalDocuments) * 100}%`
                          }}
                        ></div>
                        <div
                          className="h-full bg-amber-500"
                          style={{
                            width: `${(batch.flagged / batch.totalDocuments) * 100}%`
                          }}
                        ></div>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-slate-900">
                        <Eye size={16} />
                      </Button>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-slate-900">
                            <MoreVertical size={16} />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end" className="text-[10px] font-bold uppercase tracking-widest">
                          <DropdownMenuItem className="gap-2 p-2">
                            <Download size={14} />
                            Download Original ZIP
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 p-2 text-blue-600">
                            <FileOutput size={14} />
                            Export Data (Excel)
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

        {/* FOOTER */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            Showing 4 of 24 batches
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled className="text-[10px] font-bold uppercase tracking-widest h-8">
              Previous
            </Button>
            <Button variant="outline" size="sm" className="text-[10px] font-bold uppercase tracking-widest h-8">
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}