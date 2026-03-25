import React, { useState } from "react";
import {
  Plus,
  Settings2,
  History,
  Search,
  Trash2,
  Save,
  CheckSquare,
  Square,
  SlidersHorizontal,
  FileText,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

// Mock schemas
const mockSchemas = [
  { id: "s1", name: "Birth Certificate", language: "French", fields: 12, version: "v2.4", lastModified: "2h ago" },
  { id: "s2", name: "Marriage License", language: "French", fields: 18, version: "v1.8", lastModified: "1d ago" },
  { id: "s3", name: "Death Certificate", language: "French", fields: 10, version: "v2.1", lastModified: "3d ago" },
];

// Mock fields
const mockFields = [
  { id: "f1", name: "First Name", type: "String", required: true, threshold: 85, mapping: "first_name" },
  { id: "f2", name: "Last Name", type: "String", required: true, threshold: 85, mapping: "last_name" },
  { id: "f3", name: "Date of Birth", type: "Date", required: true, threshold: 90, mapping: "dob" },
];

export default function Schemas() {
  const [selectedSchema, setSelectedSchema] = useState("s1");

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Schema Management</h1>
          <p className="text-sm text-gray-500">
            Configure extraction & validation rules
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <History size={16} /> History
          </Button>

          <Button>
            <Plus size={16} /> New Schema
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* LEFT PANEL */}
        <div className="border rounded-lg bg-white">

          {/* Search */}
          <div className="p-3 border-b">
            <div className="relative">
              <Search size={14} className="absolute left-2 top-2 text-gray-400" />
              <Input placeholder="Search..." className="pl-7" />
            </div>
          </div>

          {/* List */}
          {mockSchemas.map((schema) => (
            <div
              key={schema.id}
              onClick={() => setSelectedSchema(schema.id)}
              className={`p-3 cursor-pointer border-l-4 ${
                selectedSchema === schema.id
                  ? "bg-blue-100 border-blue-500"
                  : "border-transparent"
              }`}
            >
              <p className="font-semibold">{schema.name}</p>
              <div className="flex gap-2 text-xs text-gray-500">
                <Badge>{schema.language}</Badge>
                <span>{schema.version}</span>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT PANEL */}
        <div className="lg:col-span-3 space-y-6">

          {/* Config */}
          <div className="border rounded-lg p-4 bg-white">

            <div className="flex justify-between mb-4">
              <div className="flex gap-3 items-center">
                <FileText />
                <h2 className="font-bold">Schema Config</h2>
              </div>

              <Button>
                <Save size={16} /> Save
              </Button>
            </div>

            {/* Fields */}
            <div className="space-y-2">
              {mockFields.map((field) => (
                <div
                  key={field.id}
                  className="flex justify-between border p-2 rounded"
                >
                  <Input defaultValue={field.name} />

                  <Select defaultValue={field.type.toLowerCase()}>
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="string">String</SelectItem>
                      <SelectItem value="number">Number</SelectItem>
                      <SelectItem value="date">Date</SelectItem>
                    </SelectContent>
                  </Select>

                  <Switch checked={field.required} />

                  <Input type="range" defaultValue={field.threshold} />

                  <Input defaultValue={field.mapping} />

                  <Button variant="ghost">
                    <Trash2 size={14} />
                  </Button>
                </div>
              ))}
            </div>

            <Button className="w-full mt-3">
              <Plus size={16} /> Add Field
            </Button>
          </div>

          {/* Rules */}
          <div className="border p-4 bg-white rounded-lg">
            <h3 className="font-semibold mb-3">Validation Rules</h3>

            <div className="flex justify-between">
              <Label>Strict Date Check</Label>
              <Switch checked />
            </div>

            <div className="flex justify-between mt-2">
              <Label>Regex Match</Label>
              <Switch checked />
            </div>
          </div>

          {/* Version */}
          <div className="border p-4 bg-white rounded-lg">
            <h3 className="font-semibold mb-3">Versioning</h3>

            <div className="flex items-center gap-2 text-green-600">
              <CheckSquare size={16} /> v2.4 Active
            </div>

            <div className="flex items-center gap-2 text-gray-500">
              <Square size={16} /> v2.3 Old
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}