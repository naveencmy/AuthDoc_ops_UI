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
  Loader2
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import UploadComponent from "@/components/UploadComponent";
import { StatusBadge } from "@/components/StatusBadge";
import { useNavigate } from "react-router-dom";

const mockBatches = [
  {
    id: "BCH-2024-001",
    uploadDate: "2024-05-15 10:30",
    totalDocuments: 450,
    status: "Completed",
    progress: 100,
    verified: 442,
    flagged: 8,
  },
  {
    id: "BCH-2024-003",
    uploadDate: "2024-05-17 09:45",
    totalDocuments: 120,
    status: "Processing",
    progress: 65,
    verified: 60,
    flagged: 18,
  }
];

export default function Batches() {
  const navigate = useNavigate();
  const [isUploading, setIsUploading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setShowUploadModal(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <h1 className="text-3xl font-bold">Batch Management</h1>

        <Dialog open={showUploadModal} onOpenChange={setShowUploadModal}>
          <DialogTrigger asChild>
            <Button>
              <Plus size={16} /> Create Batch
            </Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload ZIP</DialogTitle>
            </DialogHeader>

            <UploadComponent onUpload={handleUpload} isLoading={isUploading} />
          </DialogContent>
        </Dialog>
      </div>

      <table className="w-full border">
        <thead>
          <tr>
            <th>ID</th>
            <th>Date</th>
            <th>Volume</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {mockBatches.map((batch) => (
            <tr key={batch.id} onClick={() => navigate(`/batches/${batch.id}`)}>
              <td>{batch.id}</td>
              <td>{batch.uploadDate}</td>
              <td>{batch.totalDocuments}</td>
              <td><StatusBadge status={batch.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}