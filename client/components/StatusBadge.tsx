import React from "react";
import { Check, AlertCircle, XCircle, Info, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { DocumentStatus, BatchStatus } from "@shared/api";

export type StatusType = DocumentStatus | BatchStatus;

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
  size?: "sm" | "md";
}

export const StatusBadge = ({ status, className, size = "md" }: StatusBadgeProps) => {
  const configs: Record<StatusType, { label: string; icon: React.ReactNode; styles: string }> = {
    Verified: {
      label: "Verified",
      icon: <Check className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />,
      styles: "bg-green-50 text-green-700 border-green-200"
    },
    Flagged: {
      label: "Flagged",
      icon: <AlertCircle className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />,
      styles: "bg-amber-50 text-amber-700 border-amber-200"
    },
    Missing: {
      label: "Missing",
      icon: <XCircle className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />,
      styles: "bg-red-50 text-red-700 border-red-200"
    },
    Error: {
      label: "Error",
      icon: <XCircle className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />,
      styles: "bg-red-50 text-red-700 border-red-200"
    },
    Queued: {
      label: "Queued",
      icon: <Info className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />,
      styles: "bg-slate-50 text-slate-700 border-slate-200"
    },
    Processing: {
      label: "Processing",
      icon: <Loader2 className={cn("animate-spin", size === "sm" ? "h-3 w-3" : "h-4 w-4")} />,
      styles: "bg-blue-50 text-blue-700 border-blue-200"
    },
    Completed: {
      label: "Completed",
      icon: <Check className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />,
      styles: "bg-green-50 text-green-700 border-green-200"
    }
  };

  const config = configs[status] || {
    label: status,
    icon: <Info className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />,
    styles: "bg-slate-50 text-slate-700 border-slate-200"
  };

  return (
    <div className={cn(
      "inline-flex items-center gap-1.5 border rounded-md font-medium",
      size === "sm" ? "px-1.5 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
      config.styles,
      className
    )}>
      {config.icon}
      <span>{config.label}</span>
    </div>
  );
};
