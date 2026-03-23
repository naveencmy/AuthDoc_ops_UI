import "./global.css";
import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Batches from "./pages/Batches";
import BatchResults from "./pages/BatchResults";
import Documents from "./pages/Documents";
import DocumentDetail from "./pages/DocumentDetail";
import Schemas from "./pages/Schemas";
import Exports from "./pages/Exports";
import Settings from "./pages/Settings";
import { DashboardLayout } from "./components/DashboardLayout";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <DashboardLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/batches" element={<Batches />} />
              <Route path="/batches/:id" element={<BatchResults />} />
              <Route path="/documents" element={<Documents />} />
              <Route path="/documents/:id" element={<DocumentDetail />} />
              <Route path="/schemas" element={<Schemas />} />
              <Route path="/exports" element={<Exports />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/qc" element={<Navigate to="/batches" replace />} />
              {/* Keeping old routes for backward compatibility if needed */}
              <Route path="/upload" element={<Batches />} />
              <Route path="/results" element={<Documents />} />
              <Route path="/batch-results" element={<Batches />} />
              <Route path="/verify/:candidateId" element={<DocumentDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </DashboardLayout>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

let root: ReturnType<typeof createRoot> | null = (window as any)._reactRoot || null;

function initializeApp() {
  const rootElement = document.getElementById("root");
  if (!rootElement) return;

  if (!root) {
    root = createRoot(rootElement);
    (window as any)._reactRoot = root;
  }
  root.render(<App />);
}

initializeApp();

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    // React handles cleanup, but we can clear the root if needed
  });

  import.meta.hot.accept(
    [
      "./global.css",
      "./pages/Dashboard",
      "./pages/Batches",
      "./pages/Documents",
      "./pages/DocumentDetail",
      "./pages/Schemas",
      "./pages/Exports",
      "./pages/Settings",
      "./components/DashboardLayout",
    ],
    () => {
      initializeApp();
    },
  );
}
