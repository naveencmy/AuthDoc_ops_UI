import React, { useState } from "react";
import { FileArchive, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function UploadComponent({
  onUpload,
  isLoading = false,
  className,
}) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;

    if (files.length > 0) {
      onUpload(Array.from(files));
    }
  };

  const handleFileSelect = (e) => {
    const files = e.currentTarget.files;

    if (files && files.length > 0) {
      onUpload(Array.from(files));
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200",
        isDragOver
          ? "border-slate-900 bg-slate-50 shadow-sm"
          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50",
        isLoading ? "opacity-60 cursor-not-allowed" : "cursor-pointer",
        className
      )}
    >
      <input
        type="file"
        onChange={handleFileSelect}
        accept=".zip,.pdf,.png,.jpg,.jpeg"
        className="hidden"
        id="file-input"
        disabled={isLoading}
      />

      <label htmlFor="file-input" className="cursor-pointer block">
        {isLoading ? (
          <div className="flex flex-col items-center gap-4 py-4">
            <Loader2 className="h-10 w-10 text-slate-900 animate-spin" />
            <div>
              <p className="text-base font-bold text-slate-900 uppercase tracking-tight">
                Processing Batch...
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Extracting and analyzing civil records
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 py-4">
            <div className="p-3 bg-slate-100 rounded-full text-slate-600">
              <FileArchive className="h-8 w-8" />
            </div>

            <div>
              <p className="text-base font-bold text-slate-900 uppercase tracking-tight">
                Upload Batch Bundle
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Drag and drop a ZIP file containing scanned records
              </p>
            </div>

            <div className="flex items-center gap-2 mt-2">
              <span className="px-2 py-0.5 bg-slate-100 text-[10px] font-bold text-slate-600 rounded border border-slate-200 uppercase tracking-wider">
                ZIP
              </span>
              <span className="px-2 py-0.5 bg-slate-100 text-[10px] font-bold text-slate-600 rounded border border-slate-200 uppercase tracking-wider">
                PDF
              </span>
              <span className="px-2 py-0.5 bg-slate-100 text-[10px] font-bold text-slate-600 rounded border border-slate-200 uppercase tracking-wider">
                Images
              </span>
            </div>
          </div>
        )}
      </label>
    </div>
  );
}