import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  ZoomIn, 
  ZoomOut, 
  RotateCw, 
  Maximize2,
  Edit2,
  Check,
  X,
  History,
  Info,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  Clock,
  MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/StatusBadge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExtractedField, DocumentType } from "@shared/api";
import { cn } from "@/lib/utils";

const mockFieldsByType: Record<DocumentType, ExtractedField[]> = {
  Birth: [
    { id: "b1", name: "First Name", value: "Naveen Kumar", confidence: 98, status: "Verified", isFlagged: false, box: { x: 120, y: 150, w: 180, h: 24 } },
    { id: "b2", name: "Last Name", value: "M E", confidence: 96, status: "Verified", isFlagged: false, box: { x: 310, y: 150, w: 80, h: 24 } },
    { id: "b3", name: "Date of Birth", value: "15/05/1992", confidence: 99, status: "Verified", isFlagged: false, box: { x: 120, y: 190, w: 120, h: 24 } },
    { id: "b4", name: "Place of Birth", value: "Bangalore", confidence: 62, status: "Flagged", isFlagged: true, box: { x: 260, y: 190, w: 130, h: 24 } },
    { id: "b5", name: "Father's Name", value: "Eshwarappa M", confidence: 88, status: "Flagged", isFlagged: true, box: { x: 120, y: 230, w: 270, h: 24 } },
    { id: "b6", name: "Mother's Name", value: "Latha M", confidence: 94, status: "Verified", isFlagged: false, box: { x: 120, y: 270, w: 270, h: 24 } },
    { id: "b7", name: "Registration No", value: "BIRTH-2024-00124", confidence: 100, status: "Verified", isFlagged: false, box: { x: 500, y: 60, w: 200, h: 30 } },
  ],
  Marriage: [
    { id: "m1", name: "Groom Name", value: "John Doe", confidence: 95, status: "Verified", isFlagged: false },
    { id: "m2", name: "Bride Name", value: "Jane Smith", confidence: 92, status: "Verified", isFlagged: false },
    { id: "m3", name: "Marriage Date", value: "20/10/2020", confidence: 85, status: "Flagged", isFlagged: true },
    { id: "m4", name: "Place of Marriage", value: "Amsterdam", confidence: 99, status: "Verified", isFlagged: false },
  ],
  Death: [
    { id: "d1", name: "Deceased Name", value: "Robert Brown", confidence: 98, status: "Verified", isFlagged: false },
    { id: "d2", name: "Date of Death", value: "12/12/2023", confidence: 96, status: "Verified", isFlagged: false },
    { id: "d3", name: "Cause of Death", value: "Natural Causes", confidence: 75, status: "Flagged", isFlagged: true },
  ],
  Blank: [],
  Unknown: []
};

export default function DocumentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [zoom, setZoom] = useState(100);
  const [activeFieldId, setActiveFieldId] = useState<string | null>(null);
  const [docType, setDocType] = useState<DocumentType>("Birth");
  const [fields, setFields] = useState<ExtractedField[]>(mockFieldsByType["Birth"]);

  useEffect(() => {
    // In a real app, fetch doc details by ID
    if (id?.includes("BCH-2024-001")) setDocType("Birth");
    else if (id?.includes("DOC-2024-002")) {
      setDocType("Marriage");
      setFields(mockFieldsByType["Marriage"]);
    }
  }, [id]);

  const handleFieldChange = (id: string, newValue: string) => {
    setFields(fields.map(f => f.id === id ? { ...f, value: newValue, status: "Verified" as const } : f));
  };

  return (
    <div className="flex flex-col h-[calc(100vh-128px)] -m-8 overflow-hidden bg-slate-50">
      {/* Review Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10 shadow-sm">
        <div className="flex items-center gap-6">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="text-slate-500 hover:bg-slate-100 h-10 w-10">
            <ArrowLeft size={20} />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-slate-900 font-mono tracking-tight">{id || "DOC-FR-2024-001"}</h1>
              <Badge variant="outline" className="bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest border-transparent">{docType} Certificate</Badge>
              <Badge variant="outline" className="bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest border-blue-200">French</Badge>
            </div>
            <div className="flex items-center gap-3 mt-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <span className="flex items-center gap-1"><Layers size={12} /> Batch: BCH-2024-001</span>
              <span className="flex items-center gap-1"><Clock size={12} /> Processed 2h ago</span>
              <span className="flex items-center gap-1 text-amber-500"><AlertCircle size={12} /> 2 Fields Flagged</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="h-10 gap-2 font-bold uppercase tracking-widest text-[10px] text-slate-600 border-slate-200">
            <History size={16} />
            Audit Log
          </Button>
          <Button className="h-10 gap-2 font-bold uppercase tracking-widest text-[10px] bg-slate-900">
            <ShieldCheck size={16} />
            Complete Review
          </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left: Original Image Viewer */}
        <div className="flex-1 bg-slate-200 flex flex-col relative overflow-hidden border-r border-slate-300">
          <div className="bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 py-2.5 flex items-center justify-between absolute top-4 left-4 right-4 z-10 rounded-lg shadow-sm">
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">ORIGINAL SCAN</span>
              <div className="h-4 w-px bg-slate-200 mx-2"></div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-slate-900"><ChevronLeft size={18} /></Button>
                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Page 1 of 1</span>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-slate-900"><ChevronRight size={18} /></Button>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-slate-100 rounded-md p-0.5 border border-slate-200">
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setZoom(Math.max(50, zoom - 10))}><ZoomOut size={16} /></Button>
              <span className="text-[10px] font-bold text-slate-900 w-12 text-center">{zoom}%</span>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setZoom(Math.min(200, zoom + 10))}><ZoomIn size={16} /></Button>
              <div className="w-px h-4 bg-slate-200 mx-1"></div>
              <Button variant="ghost" size="icon" className="h-8 w-8"><RotateCw size={16} /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8"><Maximize2 size={16} /></Button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-20 flex justify-center bg-[#2d3134]">
            <div 
              className="bg-white shadow-2xl relative transition-all duration-300 origin-top" 
              style={{ width: "800px", height: "1100px", transform: `scale(${zoom / 100})` }}
            >
              {/* Mock Civil Record Scan Content */}
              <div className="p-24 flex flex-col">
                <div className="text-center mb-16 space-y-3 border-double border-4 border-slate-200 p-8">
                  <h2 className="text-2xl font-serif font-bold uppercase tracking-[0.3em] text-slate-800">République Française</h2>
                  <div className="h-px w-24 bg-slate-400 mx-auto"></div>
                  <h3 className="text-xl font-serif text-slate-700 italic tracking-widest">Extrait d'Acte de Naissance</h3>
                </div>
                
                <div className="w-full space-y-10 text-slate-800 font-serif">
                  <div className="flex border-b border-slate-200 pb-4 relative">
                    <span className="w-56 text-sm uppercase tracking-[0.15em] font-bold text-slate-400">Nom de famille:</span>
                    <span className="text-xl font-bold underline decoration-dotted decoration-slate-300 underline-offset-4 tracking-wider">KUMAR M E</span>
                  </div>
                  <div className="flex border-b border-slate-200 pb-4">
                    <span className="w-56 text-sm uppercase tracking-[0.15em] font-bold text-slate-400">Prénoms:</span>
                    <span className="text-xl font-bold underline decoration-dotted decoration-slate-300 underline-offset-4 tracking-wider">Naveen</span>
                  </div>
                  <div className="flex border-b border-slate-200 pb-4">
                    <span className="w-56 text-sm uppercase tracking-[0.15em] font-bold text-slate-400">Date de naissance:</span>
                    <span className="text-xl font-bold underline decoration-dotted decoration-slate-300 underline-offset-4 tracking-wider">15 Mai 1992</span>
                  </div>
                  <div className="flex border-b border-slate-200 pb-4">
                    <span className="w-56 text-sm uppercase tracking-[0.15em] font-bold text-slate-400">Lieu de naissance:</span>
                    <span className="text-xl font-bold underline decoration-dotted decoration-slate-300 underline-offset-4 tracking-wider">Bangalore, Inde</span>
                  </div>
                  <div className="mt-20 border-t border-slate-200 pt-8 flex justify-between">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-300">SCEC-VERIF-2024</div>
                    <div className="w-32 h-32 border-2 border-blue-900/10 rounded-full flex items-center justify-center text-blue-900/10 rotate-12">
                      <span className="text-[8px] font-black uppercase tracking-[0.4em]">OFFICIAL SEAL</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bounding Boxes for Fields */}
              {fields.map(field => field.box && (
                <div 
                  key={field.id}
                  className={cn(
                    "absolute border-2 transition-all cursor-pointer group/box",
                    activeFieldId === field.id 
                      ? "border-blue-500 bg-blue-500/15 z-20 shadow-[0_0_15px_rgba(59,130,246,0.5)]" 
                      : field.status === "Verified" 
                        ? "border-green-500/30 hover:border-green-500/60" 
                        : field.status === "Flagged"
                          ? "border-amber-500/60 bg-amber-500/5 hover:border-amber-500/90"
                          : "border-red-500/60 bg-red-500/5 hover:border-red-500/90"
                  )}
                  style={{
                    left: `${field.box.x}px`,
                    top: `${field.box.y}px`,
                    width: `${field.box.w}px`,
                    height: `${field.box.h}px`,
                  }}
                  onMouseEnter={() => setActiveFieldId(field.id)}
                  onMouseLeave={() => setActiveFieldId(null)}
                >
                  {activeFieldId === field.id && (
                    <div className="absolute -top-7 left-0 bg-slate-900 text-white text-[9px] font-black px-2 py-0.5 rounded shadow-xl whitespace-nowrap uppercase tracking-widest z-30">
                      {field.name} • {field.confidence}% CONF
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Field Extraction & Data Entry Panel */}
        <div className="w-[480px] bg-white flex flex-col overflow-hidden shadow-2xl">
          <Tabs defaultValue="structured" className="flex flex-col h-full">
            <div className="px-6 border-b border-slate-200 bg-slate-50/80">
              <TabsList className="h-14 bg-transparent gap-8">
                <TabsTrigger value="structured" className="h-14 rounded-none border-b-2 border-transparent data-[state=active]:border-slate-900 data-[state=active]:bg-transparent text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 data-[state=active]:text-slate-900 px-0">Extracted Fields</TabsTrigger>
                <TabsTrigger value="audit" className="h-14 rounded-none border-b-2 border-transparent data-[state=active]:border-slate-900 data-[state=active]:bg-transparent text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 data-[state=active]:text-slate-900 px-0">QC History</TabsTrigger>
                <TabsTrigger value="schema" className="h-14 rounded-none border-b-2 border-transparent data-[state=active]:border-slate-900 data-[state=active]:bg-transparent text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 data-[state=active]:text-slate-900 px-0">Schema Definition</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="structured" className="flex-1 overflow-y-auto p-6 space-y-4 m-0 bg-white">
              <div className="bg-amber-50 border border-amber-100 rounded-lg p-3.5 flex items-start gap-4 mb-6">
                <AlertCircle size={18} className="text-amber-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[11px] text-amber-800 font-bold uppercase tracking-widest mb-1">Low Confidence Detected</p>
                  <p className="text-[11px] text-amber-700 leading-normal font-medium">
                    "Place of Birth" and "Father's Name" fall below the 85% confidence threshold. Manual verification required against the scan.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {fields.map(field => (
                  <div 
                    key={field.id}
                    className={cn(
                      "p-4 rounded-xl border transition-all duration-200",
                      activeFieldId === field.id 
                        ? "border-blue-500 bg-blue-50/40 shadow-sm" 
                        : field.status === "Flagged"
                          ? "border-amber-200 bg-amber-50/30"
                          : "border-slate-100 hover:border-slate-200"
                    )}
                    onMouseEnter={() => setActiveFieldId(field.id)}
                    onMouseLeave={() => setActiveFieldId(null)}
                  >
                    <div className="flex justify-between items-start mb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{field.name}</span>
                        {field.confidence < 85 && <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 text-[8px] font-black uppercase tracking-widest px-1.5 h-4">Low Conf</Badge>}
                      </div>
                      <StatusBadge status={field.status} size="sm" />
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Input 
                        value={field.value} 
                        onChange={(e) => field.status === "Flagged" && handleFieldChange(field.id, e.target.value)}
                        readOnly={field.status === "Verified"}
                        className={cn(
                          "h-11 font-mono text-sm font-bold bg-white border-slate-200 focus-visible:ring-slate-900 rounded-lg",
                          field.status === "Verified" ? "text-slate-900 bg-slate-50 border-transparent opacity-80" : "text-amber-900"
                        )}
                      />
                      {field.status === "Flagged" ? (
                        <Button
                          onClick={() => handleFieldChange(field.id, field.value)}
                          className="h-11 w-11 flex-shrink-0 bg-green-600 hover:bg-green-700 text-white rounded-lg p-0 shadow-md shadow-green-600/20"
                        >
                          <Check size={18} />
                        </Button>
                      ) : (
                        <div className="h-11 w-11 flex items-center justify-center text-green-500 bg-green-50 rounded-lg border border-green-100">
                          <ShieldCheck size={18} />
                        </div>
                      )}
                    </div>

                    <div className="mt-2.5 flex justify-between items-center">
                      <div className="flex items-center gap-2.5">
                        <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={cn(
                              "h-full transition-all duration-500",
                              field.confidence > 90 ? "bg-green-500" : field.confidence > 70 ? "bg-amber-500" : "bg-red-500"
                            )}
                            style={{ width: `${field.confidence}%` }}
                          ></div>
                        </div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">OCR: {field.confidence}%</span>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="h-6 px-2 text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900">
                          <HelpCircle size={10} className="mr-1" />
                          Mark Unclear
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="audit" className="flex-1 m-0 p-6 space-y-6">
              <div className="space-y-6">
                <AuditItem 
                  user="System Engine" 
                  action="Initial Extraction" 
                  time="10:30 AM" 
                  details="Extraction completed with 2 low-confidence fields using SCEC-V2 engine."
                />
                <AuditItem 
                  user="Admin User" 
                  action="Manual Update" 
                  time="11:15 AM" 
                  details='Updated "Father Name" from "Eshwar" to "Eshwarappa M" based on scan visual.'
                  isUser
                />
              </div>
              <div className="mt-auto pt-6 border-t border-slate-100">
                <div className="flex gap-3">
                  <Input placeholder="Add internal review note..." className="h-10 text-[10px] font-bold uppercase tracking-widest border-slate-200" />
                  <Button size="icon" className="h-10 w-10 flex-shrink-0 bg-slate-900 text-white rounded-lg"><MessageSquare size={16} /></Button>
                </div>
              </div>
            </TabsContent>

            <div className="p-6 border-t border-slate-200 bg-slate-50 flex gap-3">
              <Button variant="outline" className="flex-1 h-12 font-black uppercase tracking-[0.2em] text-[10px] border-slate-300 hover:bg-white text-red-600 hover:text-red-700">Flag for Supervisor</Button>
              <Button className="flex-1 h-12 bg-slate-900 hover:bg-slate-800 text-white font-black uppercase tracking-[0.2em] text-[10px] shadow-lg shadow-slate-900/20">Verify & Next</Button>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function AuditItem({ user, action, time, details, isUser }: { user: string, action: string, time: string, details: string, isUser?: boolean }) {
  return (
    <div className="flex gap-4">
      <div className={cn(
        "w-10 h-10 rounded-xl flex items-center justify-center text-[10px] font-black uppercase tracking-widest",
        isUser ? "bg-blue-900 text-white shadow-md shadow-blue-900/20" : "bg-slate-100 text-slate-500 border border-slate-200"
      )}>{user.split(' ').map(n => n[0]).join('')}</div>
      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
          <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{user}</span>
          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{time}</span>
        </div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 text-blue-600">{action}</p>
        <div className={cn(
          "p-3 rounded-lg border text-[11px] leading-relaxed font-medium",
          isUser ? "bg-blue-50 border-blue-100 text-blue-900" : "bg-slate-50 border-slate-100 text-slate-600"
        )}>
          {details}
        </div>
      </div>
    </div>
  );
}
