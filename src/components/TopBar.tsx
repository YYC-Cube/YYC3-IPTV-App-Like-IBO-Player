import { Section } from "../App";

const SECTION_TITLES: Record<Section, string> = {
  live: "TV ao Vivo",
  vod: "Filmes & Séries",
  epg: "Guia de Programação",
  search: "Pesquisar",
  settings: "Configurações",
};

interface Props {
  section: Section;
}

export default function TopBar({ section }: Props) {
  return (
    <header
      className="flex items-center justify-between px-6 flex-shrink-0"
      style={{
        height: 56,
        background: "#0e1118",
        borderBottom: "1px solid #1f2535",
      }}
    >
      <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 16, color: "#f0f2f7" }}>
        {SECTION_TITLES[section]}
      </div>
      <div className="flex items-center gap-3">
        {/* Connection status */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full" style={{ background: "#141821", border: "1px solid #1f2535" }}>
          <span className="live-dot w-2 h-2 rounded-full" style={{ background: "#00d264", display: "inline-block" }}></span>
          <span style={{ fontSize: 11, color: "#8892a4", fontFamily: "'JetBrains Mono', monospace" }}>Conectado</span>
        </div>
        {/* Notifications */}
        <button
          style={{ width: 36, height: 36, borderRadius: 8, background: "#141821", border: "1px solid #1f2535", color: "#8892a4", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 16, height: 16 }}>
            <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
          </svg>
        </button>
        {/* Time */}
        <div style={{ fontSize: 12, color: "#4a5568", fontFamily: "'JetBrains Mono', monospace" }}>
          {new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
        </div>
      </div>
    </header>
  );
}
