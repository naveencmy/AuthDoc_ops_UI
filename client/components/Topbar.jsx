import React from "react";
import { Bell, User, Globe, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function Topbar() {
  return (
    <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-6 fixed top-0 right-0 left-64 z-10">
      <div className="flex items-center gap-4">
        <div className="flex flex-col">
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">
            Tenant
          </span>
          <span className="text-sm font-semibold text-slate-900">
            AuthDoc Global Ops
          </span>
        </div>

        <div className="h-8 w-px bg-slate-200 mx-2"></div>

        <div className="flex flex-col">
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">
            Role
          </span>
          <span className="text-sm font-semibold text-slate-900 text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
            Administrator
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-2 text-slate-600">
              <Globe size={18} />
              <span className="text-sm">English (US)</span>
              <ChevronDown size={14} />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuItem>English (US)</DropdownMenuItem>
            <DropdownMenuItem>French (FR)</DropdownMenuItem>
            <DropdownMenuItem>Dutch (NL)</DropdownMenuItem>
            <DropdownMenuItem>Russian (RU)</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="ghost" size="icon" className="text-slate-600 relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </Button>

        <div className="h-8 w-px bg-slate-200 mx-1"></div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-2 pl-2">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                <User size={18} />
              </div>

              <div className="flex flex-col items-start">
                <span className="text-sm font-semibold text-slate-900 leading-none">
                  Naveen Kumar
                </span>
                <span className="text-xs text-slate-500">
                  naveen@authdoc.io
                </span>
              </div>

              <ChevronDown size={14} className="text-slate-400" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile Settings</DropdownMenuItem>
            <DropdownMenuItem>Team Management</DropdownMenuItem>
            <DropdownMenuItem>API Keys</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}