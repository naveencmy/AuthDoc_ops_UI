import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Maximize2,
  Check,
  History,
  AlertCircle,
  HelpCircle,
  Clock,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Layers
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/StatusBadge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// helper
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

// mock data
const mockFieldsByType = {
  Birth: [
    { id: "b1", name: "First Name", value: "Naveen Kumar", confidence: 98, status: "Verified", isFlagged: false },
    { id: "b2", name: "Last Name", value: "M E", confidence: 96, status: "Verified", isFlagged: false },
    { id: "b3", name: "Place of Birth", value: "Bangalore", confidence: 62, status: "Flagged", isFlagged: true }
  ],
  Marriage: [],
  Death: [],
  Unknown: []
};

export default function DocumentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [zoom, setZoom] = useState(100);
  const [docType, setDocType] = useState("Birth");
  const [fields, setFields] = useState(mockFieldsByType["Birth"]);

  useEffect(() => {
    if (id?.includes("DOC-2")) {
      setDocType("Marriage");
      setFields(mockFieldsByType["Marriage"]);
    }
  }, [id]);

  const handleFieldChange = (fid, value) => {
    setFields(fields.map(f =>
      f.id === fid ? { ...f, value, status: "Verified" } : f
    ));
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50">

      {/* HEADER */}
      <div className="bg-white border-b p-4 flex justify-between">
        <div className="flex items-center gap-4">
          <Button onClick={() => navigate(-1)}>
            <ArrowLeft size={18} />
          </Button>

          <div>
            <h2 className="font-bold">{id}</h2>
            <div className="flex gap-2 mt-1">
              <Badge>{docType}</Badge>
              <Badge>French</Badge>
            </div>
          </div>
        </div>

        <Button>
          <ShieldCheck size={16} /> Complete Review
        </Button>
      </div>

      <div className="flex flex-1">

        {/* LEFT SIDE - IMAGE */}
        <div className="flex-1 bg-gray-200 flex flex-col items-center justify-center">

          <div className="flex gap-2 mb-2">
            <Button onClick={() => setZoom(zoom - 10)}><ZoomOut size={16} /></Button>
            <span>{zoom}%</span>
            <Button onClick={() => setZoom(zoom + 10)}><ZoomIn size={16} /></Button>
          </div>

          <div
            className="bg-white shadow-lg"
            style={{
              width: "600px",
              height: "800px",
              transform: `scale(${zoom / 100})`
            }}
          >
            <div className="p-10">
              <h3 className="text-center font-bold">Document Preview</h3>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - FIELDS */}
        <div className="w-[400px] bg-white p-4 overflow-y-auto">

          <Tabs defaultValue="fields">

            <TabsList>
              <TabsTrigger value="fields">Fields</TabsTrigger>
              <TabsTrigger value="audit">Audit</TabsTrigger>
            </TabsList>

            {/* FIELDS TAB */}
            <TabsContent value="fields">

              <div className="bg-yellow-100 p-2 mb-4 flex gap-2">
                <AlertCircle size={16} />
                <span>Low confidence fields detected</span>
              </div>

              {fields.map(field => (
                <div key={field.id} className="border p-3 mb-3 rounded">

                  <div className="flex justify-between">
                    <span className="text-xs">{field.name}</span>
                    <StatusBadge status={field.status} />
                  </div>

                  <div className="flex gap-2 mt-2">
                    <Input
                      value={field.value}
                      onChange={(e) => handleFieldChange(field.id, e.target.value)}
                    />

                    {field.status === "Flagged" ? (
                      <Button onClick={() => handleFieldChange(field.id, field.value)}>
                        <Check size={14} />
                      </Button>
                    ) : (
                      <ShieldCheck size={18} />
                    )}
                  </div>

                  <p className="text-xs mt-1">Confidence: {field.confidence}%</p>

                </div>
              ))}

            </TabsContent>

            {/* AUDIT TAB */}
            <TabsContent value="audit">
              <p>Audit History (mock)</p>

              <div className="mt-4 flex gap-2">
                <Input placeholder="Add note..." />
                <Button><MessageSquare size={16} /></Button>
              </div>
            </TabsContent>

          </Tabs>
        </div>
      </div>
    </div>
  );
}