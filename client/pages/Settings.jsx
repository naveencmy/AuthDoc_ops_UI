import React from "react";
import { 
  Settings as SettingsIcon, 
  Key, 
  Globe, 
  Database, 
  Bell, 
  ShieldCheck,
  Save,
  Trash2,
  Lock,
  RefreshCw
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

export default function Settings() {
  return (
    <div className="max-w-4xl space-y-8 pb-16">
      {/* Header */}
      <div className="flex justify-between items-end border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            System Configuration
          </h1>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mt-1">
            Enterprise Operational Parameters
          </p>
        </div>
        <Button className="bg-slate-900 hover:bg-slate-800 text-white gap-2 font-black uppercase tracking-widest text-[10px] h-10 px-6">
          <Save size={16} />
          Save Changes
        </Button>
      </div>

      <div className="space-y-12">
        {/* Extraction Settings */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <SettingsIcon size={18} className="text-blue-600" />
            <h2 className="text-sm font-black uppercase tracking-widest text-slate-900">
              Extraction & Intelligence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
            {/* Left */}
            <div className="space-y-4">
              <div>
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                  Global Confidence Threshold
                </Label>

                <div className="flex items-center gap-4">
                  <Input type="range" defaultValue={85} className="flex-1 h-2" />
                  <span className="text-sm font-bold text-slate-900 w-12 text-right">
                    85%
                  </span>
                </div>

                <p className="text-[10px] text-slate-400 italic">
                  Fields below this value are flagged for manual review.
                </p>
              </div>

              <div className="flex items-center justify-between py-2 border-t border-slate-50 mt-4">
                <div>
                  <Label className="text-xs font-bold text-slate-700">
                    Strict Date Validation
                  </Label>
                  <p className="text-[10px] text-slate-400">
                    Validate extracted dates against calendar logic.
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>

            {/* Right */}
            <div className="space-y-4">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                Primary Extraction Engine
              </Label>

              <Select defaultValue="v2-stable">
                <SelectTrigger className="h-10 text-[10px] font-bold uppercase tracking-widest border-slate-200">
                  <SelectValue placeholder="Select Engine" />
                </SelectTrigger>
                <SelectContent className="text-[10px] font-bold uppercase tracking-widest">
                  <SelectItem value="v2-stable">
                    SCEC-V2 Stable (Balanced)
                  </SelectItem>
                  <SelectItem value="v2-pro">
                    SCEC-V2 Professional (High-Res)
                  </SelectItem>
                  <SelectItem value="legacy">
                    Legacy V1
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Security */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Key size={18} className="text-purple-600" />
            <h2 className="text-sm font-black uppercase tracking-widest text-slate-900">
              Security & Integration
            </h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* API Key */}
              <div>
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                  Master API Gateway Key
                </Label>

                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                    <Input
                      value="••••••••••••••••••••"
                      readOnly
                      className="pl-9 font-mono text-xs bg-slate-50 border-slate-100"
                    />
                  </div>
                  <Button variant="outline" size="icon">
                    <RefreshCw size={16} />
                  </Button>
                </div>
              </div>

              {/* Environment */}
              <div>
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                  Security Environment
                </Label>

                <div className="h-10 flex items-center px-4 bg-green-50 text-green-700 border border-green-100 rounded-lg text-[10px] font-black uppercase tracking-widest">
                  <ShieldCheck size={14} className="mr-2" />
                  Encrypted Production Mode
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Storage */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Database size={18} className="text-slate-600" />
            <h2 className="text-sm font-black uppercase tracking-widest text-slate-900">
              Storage & Lifecycle
            </h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Auto-Archive After Export
                </p>
                <p className="text-[10px] text-slate-400">
                  Move data to cold storage after export.
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Retention Period
                </p>
              </div>

              <Select defaultValue="90d">
                <SelectTrigger className="w-32 h-10 text-[10px] font-bold uppercase">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30d">30 Days</SelectItem>
                  <SelectItem value="90d">90 Days</SelectItem>
                  <SelectItem value="1y">1 Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Danger */}
        <section>
          <div className="p-8 border border-red-100 bg-red-50 rounded-xl flex justify-between">
            <div>
              <h3 className="text-xs font-black text-red-700 uppercase">
                Purge Data
              </h3>
              <p className="text-[10px] text-red-600">
                Delete all logs permanently
              </p>
            </div>

            <Button variant="outline" className="border-red-200 text-red-600">
              <Trash2 size={16} className="mr-2" />
              Wipe Data
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}