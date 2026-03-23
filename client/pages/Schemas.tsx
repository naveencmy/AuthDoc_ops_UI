import React, { useState } from "react";
import { 
  Plus, 
  Settings2, 
  Database, 
  History, 
  ChevronRight, 
  Search, 
  Trash2, 
  Save, 
  CheckSquare, 
  Square,
  SlidersHorizontal,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface SchemaField {
  id: string;
  name: string;
  type: "String" | "Number" | "Date" | "Enum";
  required: boolean;
  threshold: number;
  mapping: string;
}

const mockSchemas = [
  { id: "s1", name: "Birth Certificate", language: "French", fields: 12, version: "v2.4", lastModified: "2h ago" },
  { id: "s2", name: "Marriage License", language: "French", fields: 18, version: "v1.8", lastModified: "1d ago" },
  { id: "s3", name: "Death Certificate", language: "French", fields: 10, version: "v2.1", lastModified: "3d ago" },
  { id: "s4", name: "Birth Certificate", language: "Dutch", fields: 12, version: "v2.3", lastModified: "1w ago" },
  { id: "s5", name: "Marriage License", language: "Dutch", fields: 16, version: "v1.5", lastModified: "2w ago" },
];

const mockFields: SchemaField[] = [
  { id: "f1", name: "First Name", type: "String", required: true, threshold: 85, mapping: "first_name, given_names" },
  { id: "f2", name: "Last Name", type: "String", required: true, threshold: 85, mapping: "last_name, surname" },
  { id: "f3", name: "Date of Birth", type: "Date", required: true, threshold: 90, mapping: "dob, date_of_birth, born_on" },
  { id: "f4", name: "Place of Birth", type: "String", required: false, threshold: 75, mapping: "pob, born_at" },
  { id: "f5", name: "Father's Name", type: "String", required: false, threshold: 80, mapping: "father, sire" },
  { id: "f6", name: "Mother's Name", type: "String", required: false, threshold: 80, mapping: "mother, dame" },
];

export default function Schemas() {
  const [selectedSchema, setSelectedSchema] = useState(mockSchemas[0].id);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Schema Management</h1>
          <p className="text-slate-500 text-sm">Configure document extraction logic and validation rules.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2 font-bold uppercase tracking-tighter text-[10px]">
            <History size={16} />
            Version History
          </Button>
          <Button className="bg-slate-900 text-white hover:bg-slate-800 gap-2 font-bold uppercase tracking-tighter text-[10px]">
            <Plus size={16} />
            New Schema
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left: Schema List */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col h-fit">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest">Doc Types</h3>
          </div>
          <div className="p-3 border-b border-slate-100">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <Input placeholder="Filter..." className="pl-8 h-8 text-xs bg-slate-50 border-slate-200" />
            </div>
          </div>
          <div className="divide-y divide-slate-100">
            {mockSchemas.map((schema) => (
              <div 
                key={schema.id} 
                onClick={() => setSelectedSchema(schema.id)}
                className={`p-4 cursor-pointer transition-all border-l-4 ${
                  selectedSchema === schema.id 
                    ? "bg-blue-50/50 border-blue-500 shadow-inner" 
                    : "hover:bg-slate-50 border-transparent"
                }`}
              >
                <div className="flex flex-col gap-1 mb-2">
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-tight">{schema.name}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[9px] font-bold uppercase tracking-widest bg-slate-100 border-slate-200 text-slate-600 px-1 py-0">{schema.language}</Badge>
                    <span className="text-[10px] text-slate-400 font-medium">Ver: {schema.version}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center text-[10px] font-medium text-slate-400">
                  <span>{schema.fields} fields</span>
                  <span>{schema.lastModified}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Schema Configuration */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-8">
            <div className="flex justify-between items-center border-b border-slate-100 pb-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                  <FileText size={24} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 uppercase tracking-tight">Birth Certificate Configuration</h2>
                  <p className="text-xs text-slate-500 font-medium">French Language • Schema Version 2.4 (Current Active)</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-2 font-bold uppercase tracking-tighter text-[10px]">
                  <SlidersHorizontal size={14} />
                  Global Rules
                </Button>
                <Button className="bg-slate-900 text-white hover:bg-slate-800 gap-2 font-bold uppercase tracking-tighter text-[10px]">
                  <Save size={14} />
                  Save Draft
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest px-2">
                <div className="flex items-center gap-4">
                  <span className="w-48">Field Name</span>
                  <span className="w-24">Type</span>
                  <span className="w-16 text-center">Required</span>
                </div>
                <div className="flex items-center gap-8">
                  <span className="w-24 text-center">Confidence Min</span>
                  <span className="w-48">Mapping Keywords</span>
                  <span className="w-12 text-right">Actions</span>
                </div>
              </div>

              <div className="space-y-2">
                {mockFields.map((field) => (
                  <div key={field.id} className="group flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-lg hover:border-slate-300 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-48 flex items-center gap-2">
                        <Input defaultValue={field.name} className="h-8 text-xs font-bold bg-white" />
                      </div>
                      <div className="w-24">
                        <Select defaultValue={field.type.toLowerCase()}>
                          <SelectTrigger className="h-8 text-[10px] font-bold uppercase tracking-widest bg-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="string">String</SelectItem>
                            <SelectItem value="number">Number</SelectItem>
                            <SelectItem value="date">Date</SelectItem>
                            <SelectItem value="enum">Enum</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="w-16 flex justify-center">
                        <Switch checked={field.required} />
                      </div>
                    </div>

                    <div className="flex items-center gap-8">
                      <div className="w-24 flex items-center gap-2 px-2 bg-white border border-slate-200 rounded h-8">
                         <span className="text-[10px] font-bold text-slate-900">{field.threshold}%</span>
                         <Input type="range" className="w-full h-1" defaultValue={field.threshold} />
                      </div>
                      <div className="w-48">
                        <Input defaultValue={field.mapping} className="h-8 text-[10px] font-mono bg-white" />
                      </div>
                      <div className="w-12 text-right flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-400 group-hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Trash2 size={14} />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-400">
                          <Settings2 size={14} />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="outline" className="w-full border-dashed border-2 h-12 text-slate-500 hover:text-slate-900 gap-2 font-bold uppercase tracking-widest text-[10px]">
                <Plus size={16} />
                Add New Field Definition
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                <SlidersHorizontal size={14} className="text-blue-500" />
                Validation Rules
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg">
                  <div className="space-y-0.5">
                    <Label className="text-xs font-bold text-slate-700">Strict Date Check</Label>
                    <p className="text-[10px] text-slate-500">Validate dates against calendar logic.</p>
                  </div>
                  <Switch checked={true} />
                </div>
                <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg">
                  <div className="space-y-0.5">
                    <Label className="text-xs font-bold text-slate-700">Regex Value Match</Label>
                    <p className="text-[10px] text-slate-500">Enforce document-specific patterns.</p>
                  </div>
                  <Switch checked={true} />
                </div>
                <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg opacity-50">
                  <div className="space-y-0.5">
                    <Label className="text-xs font-bold text-slate-700">Geo-Mapping Check</Label>
                    <p className="text-[10px] text-slate-500">Cross-reference place names (requires Pro).</p>
                  </div>
                  <Switch checked={false} disabled={true} />
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                <History size={14} className="text-purple-500" />
                Active Versioning
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-2 bg-green-50 text-green-700 border border-green-100 rounded-lg">
                  <CheckSquare size={16} />
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold">v2.4 - Production</span>
                      <span className="text-[9px] uppercase tracking-tighter">Active</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 text-slate-500 border border-slate-100 rounded-lg">
                  <Square size={16} />
                  <div className="flex-1">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span>v2.3 - Archive</span>
                      <span className="text-[9px] uppercase tracking-tighter">Inactive</span>
                    </div>
                  </div>
                </div>
                <Button variant="link" className="text-[10px] font-bold uppercase tracking-widest text-blue-600 p-0 h-auto underline">
                  Promote v2.5 to Staging
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
