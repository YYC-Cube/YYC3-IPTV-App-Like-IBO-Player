import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import LiveTV from "./components/LiveTV";
import VOD from "./components/VOD";
import EPGGuide from "./components/EPGGuide";
import Search from "./components/Search";
import Settings from "./components/Settings";

export type Section = "live" | "vod" | "epg" | "search" | "settings";

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>("live");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-full w-full overflow-hidden" style={{ background: "#080a0f", fontFamily: "'Inter', sans-serif" }}>
      <Sidebar
        active={activeSection}
        onSelect={setActiveSection}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopBar section={activeSection} />
        <main className="flex-1 overflow-hidden">
          {activeSection === "live" && <LiveTV />}
          {activeSection === "vod" && <VOD />}
          {activeSection === "epg" && <EPGGuide />}
          {activeSection === "search" && <Search />}
          {activeSection === "settings" && <Settings />}
        </main>
      </div>
    </div>
  );
}
