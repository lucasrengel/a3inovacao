import { useState } from "react";
import { useStore } from "../../store/AppStore";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { HomePage } from "../../pages/HomePage";
import { AssistantPage } from "../../pages/AssistantPage";
import { SimulationPage } from "../../pages/SimulationPage";
import { DocumentsPage } from "../../pages/DocumentsPage";
import { TrackingPage } from "../../pages/TrackingPage";

export function AppShell() {
  const { view } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="lg:pl-72">
        <Topbar onMenu={() => setMenuOpen(true)} />

        <main className="mx-auto max-w-7xl px-5 py-6 sm:px-8 sm:py-8">
          <div key={view} className="animate-fade-in">
            {view === "home" && <HomePage />}
            {view === "assistant" && <AssistantPage />}
            {view === "simulation" && <SimulationPage />}
            {view === "documents" && <DocumentsPage />}
            {view === "tracking" && <TrackingPage />}
          </div>
        </main>
      </div>
    </div>
  );
}
