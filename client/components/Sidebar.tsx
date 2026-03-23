import React from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Layers, 
  FileText, 
  CheckSquare, 
  Settings, 
  Database, 
  Download
} from "lucide-react";

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

function NavItem({ to, icon, label, active }: NavItemProps) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
        active 
          ? "bg-slate-100 text-slate-900 font-medium" 
          : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
      }`}
    >
      <span className={active ? "text-slate-900" : "text-slate-400"}>{icon}</span>
      <span className="text-sm">{label}</span>
    </Link>
  );
}

export function Sidebar() {
  const location = useLocation();
  
  return (
    <div className="w-64 border-r border-slate-200 bg-white h-screen flex flex-col fixed left-0 top-0 z-20">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center gap-2 font-black text-xl text-slate-900 uppercase tracking-tighter">
          <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white shadow-lg shadow-slate-900/20">
            <Layers size={18} />
          </div>
          AuthDoc
        </div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1.5 ml-0.5">Civil records</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <NavItem 
          to="/" 
          icon={<LayoutDashboard size={20} />} 
          label="Dashboard" 
          active={location.pathname === "/"} 
        />
        <NavItem 
          to="/batches" 
          icon={<Layers size={20} />} 
          label="Batches" 
          active={location.pathname.startsWith("/batches")} 
        />
        <NavItem
          to="/documents"
          icon={<FileText size={20} />}
          label="Documents"
          active={location.pathname.startsWith("/documents")}
        />
        <NavItem
          to="/schemas"
          icon={<Database size={20} />}
          label="Schemas"
          active={location.pathname.startsWith("/schemas")}
        />
        <NavItem 
          to="/exports" 
          icon={<Download size={20} />} 
          label="Exports" 
          active={location.pathname.startsWith("/exports")} 
        />
      </nav>
      
      <div className="p-4 border-t border-slate-100">
        <NavItem 
          to="/settings" 
          icon={<Settings size={20} />} 
          label="Settings" 
          active={location.pathname.startsWith("/settings")} 
        />
      </div>
    </div>
  );
}
