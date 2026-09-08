import { useState } from "react";

type SettingTab = "conta" | "stream" | "aparencia" | "playlist" | "sobre";

const TABS: { id: SettingTab; label: string }[] = [
  { id: "conta", label: "Conta" },
  { id: "stream", label: "Streaming" },
  { id: "aparencia", label: "Aparência" },
  { id: "playlist", label: "Playlist M3U" },
  { id: "sobre", label: "Sobre" },
];

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      style={{
        width: 44,
        height: 24,
        borderRadius: 12,
        background: on ? "#e50914" : "#2a3347",
        border: "none",
        cursor: "pointer",
        position: "relative",
        transition: "background 0.2s",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: "absolute",
          top: 2,
          left: on ? 22 : 2,
          width: 20,
          height: 20,
          borderRadius: 10,
          background: "white",
          transition: "left 0.2s",
          display: "block",
          boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
        }}
      />
    </button>
  );
}

function SettingRow({ label, desc, children }: { label: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-4" style={{ borderBottom: "1px solid #1f2535" }}>
      <div>
        <div style={{ fontSize: 14, fontWeight: 500, color: "#f0f2f7" }}>{label}</div>
        {desc && <div style={{ fontSize: 12, color: "#4a5568", marginTop: 2 }}>{desc}</div>}
      </div>
      {children}
    </div>
  );
}

export default function Settings() {
  const [tab, setTab] = useState<SettingTab>("conta");
  const [settings, setSettings] = useState({
    autoplay: true,
    hd: true,
    notifications: false,
    darkMode: true,
    subtitles: false,
    parentalControl: false,
    quality: "Auto",
    bufferSize: "4",
    language: "Português",
    skipIntro: true,
  });

  const toggle = (key: keyof typeof settings) =>
    setSettings((s) => ({ ...s, [key]: !s[key] }));

  return (
    <div className="h-full flex overflow-hidden" style={{ background: "#080a0f" }}>
      {/* Sidebar tabs */}
      <div className="flex-shrink-0 py-6 px-3" style={{ width: 200, background: "#0e1118", borderRight: "1px solid #1f2535" }}>
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="w-full text-left px-4 py-3 rounded-lg mb-1 transition-all-smooth"
            style={{
              background: tab === t.id ? "rgba(229,9,20,0.1)" : "transparent",
              border: "none",
              color: tab === t.id ? "#e50914" : "#8892a4",
              fontSize: 13,
              fontWeight: tab === t.id ? 600 : 400,
              cursor: "pointer",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scroll-hidden px-8 py-6">
        {tab === "conta" && (
          <div style={{ maxWidth: 540 }}>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 20, color: "#f0f2f7", marginBottom: 24 }}>Conta</h2>
            {/* Profile card */}
            <div className="flex items-center gap-4 p-4 rounded-xl mb-6" style={{ background: "#0e1118", border: "1px solid #1f2535" }}>
              <div className="flex items-center justify-center rounded-full font-bold text-white" style={{ width: 56, height: 56, background: "linear-gradient(135deg,#e50914,#ff6b35)", fontSize: 20, fontFamily: "'Outfit',sans-serif" }}>U</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#f0f2f7", fontFamily: "'Outfit', sans-serif" }}>Usuário Premium</div>
                <div style={{ fontSize: 13, color: "#4a5568" }}>usuario@email.com</div>
                <div className="flex items-center gap-2 mt-1">
                  <span style={{ fontSize: 10, fontWeight: 700, background: "#f5c518", color: "#000", padding: "2px 6px", borderRadius: 4 }}>PREMIUM</span>
                  <span style={{ fontSize: 11, color: "#00d264" }}>Válido até 08/09/2027</span>
                </div>
              </div>
            </div>
            <SettingRow label="Notificações" desc="Receber alertas de programas favoritos"><Toggle on={!!settings.notifications} onToggle={() => toggle("notifications")} /></SettingRow>
            <SettingRow label="Controle Parental" desc="Requer senha para conteúdo adulto"><Toggle on={!!settings.parentalControl} onToggle={() => toggle("parentalControl")} /></SettingRow>
            <SettingRow label="Idioma" desc="Idioma da interface">
              <select style={{ background: "#141821", border: "1px solid #2a3347", color: "#f0f2f7", borderRadius: 8, padding: "6px 12px", fontSize: 13, fontFamily: "'Inter', sans-serif", outline: "none", cursor: "pointer" }}>
                <option>Português</option>
                <option>English</option>
                <option>Español</option>
              </select>
            </SettingRow>
            <div className="mt-6">
              <button style={{ padding: "10px 20px", borderRadius: 8, background: "rgba(229,9,20,0.1)", border: "1px solid rgba(229,9,20,0.3)", color: "#e50914", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'Inter', sans-serif" }}>
                Sair da conta
              </button>
            </div>
          </div>
        )}

        {tab === "stream" && (
          <div style={{ maxWidth: 540 }}>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 20, color: "#f0f2f7", marginBottom: 24 }}>Streaming</h2>
            <SettingRow label="Qualidade padrão" desc="Qualidade de vídeo preferida">
              <select style={{ background: "#141821", border: "1px solid #2a3347", color: "#f0f2f7", borderRadius: 8, padding: "6px 12px", fontSize: 13, fontFamily: "'Inter', sans-serif", outline: "none", cursor: "pointer" }}>
                <option>Auto</option>
                <option>4K</option>
                <option>FHD 1080p</option>
                <option>HD 720p</option>
                <option>SD 480p</option>
              </select>
            </SettingRow>
            <SettingRow label="Autoplay" desc="Reprodução automática ao selecionar canal"><Toggle on={!!settings.autoplay} onToggle={() => toggle("autoplay")} /></SettingRow>
            <SettingRow label="HD Preferido" desc="Preferir streams em alta definição"><Toggle on={!!settings.hd} onToggle={() => toggle("hd")} /></SettingRow>
            <SettingRow label="Pular Intro" desc="Pular abertura automaticamente em séries"><Toggle on={!!settings.skipIntro} onToggle={() => toggle("skipIntro")} /></SettingRow>
            <SettingRow label="Legendas" desc="Mostrar legendas quando disponíveis"><Toggle on={!!settings.subtitles} onToggle={() => toggle("subtitles")} /></SettingRow>
            <SettingRow label="Buffer (segundos)" desc="Tamanho do buffer de pré-carregamento">
              <select style={{ background: "#141821", border: "1px solid #2a3347", color: "#f0f2f7", borderRadius: 8, padding: "6px 12px", fontSize: 13, fontFamily: "'Inter', sans-serif", outline: "none", cursor: "pointer" }}>
                <option>2</option>
                <option>4</option>
                <option>8</option>
                <option>16</option>
              </select>
            </SettingRow>
          </div>
        )}

        {tab === "aparencia" && (
          <div style={{ maxWidth: 540 }}>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 20, color: "#f0f2f7", marginBottom: 24 }}>Aparência</h2>
            <SettingRow label="Tema escuro" desc="Usar tema escuro (recomendado)"><Toggle on={true} onToggle={() => {}} /></SettingRow>
            <SettingRow label="Cor de destaque" desc="Cor principal da interface">
              <div className="flex gap-2">
                {["#e50914", "#1a73e8", "#00d264", "#f5c518", "#ff6b35"].map((color) => (
                  <button key={color} style={{ width: 24, height: 24, borderRadius: 12, background: color, border: color === "#e50914" ? "2px solid white" : "2px solid transparent", cursor: "pointer" }} />
                ))}
              </div>
            </SettingRow>
            <SettingRow label="Tamanho da fonte" desc="Tamanho base do texto">
              <select style={{ background: "#141821", border: "1px solid #2a3347", color: "#f0f2f7", borderRadius: 8, padding: "6px 12px", fontSize: 13, fontFamily: "'Inter', sans-serif", outline: "none", cursor: "pointer" }}>
                <option>Pequeno</option>
                <option>Médio</option>
                <option>Grande</option>
              </select>
            </SettingRow>
          </div>
        )}

        {tab === "playlist" && (
          <div style={{ maxWidth: 540 }}>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 20, color: "#f0f2f7", marginBottom: 24 }}>Playlist M3U</h2>
            <div className="p-4 rounded-xl mb-4" style={{ background: "#0e1118", border: "1px solid #1f2535" }}>
              <div style={{ fontSize: 12, color: "#4a5568", marginBottom: 8, fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase", letterSpacing: "0.05em" }}>URL da Playlist</div>
              <input
                placeholder="http://exemplo.com/lista.m3u"
                style={{
                  width: "100%", background: "#141821", border: "1px solid #2a3347", color: "#f0f2f7",
                  borderRadius: 8, padding: "10px 14px", fontSize: 13, fontFamily: "'JetBrains Mono', monospace",
                  outline: "none",
                }}
              />
            </div>
            <div className="p-4 rounded-xl mb-4" style={{ background: "#0e1118", border: "1px solid #1f2535" }}>
              <div style={{ fontSize: 12, color: "#4a5568", marginBottom: 8, fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase", letterSpacing: "0.05em" }}>URL EPG (XMLTV)</div>
              <input
                placeholder="http://exemplo.com/epg.xml"
                style={{
                  width: "100%", background: "#141821", border: "1px solid #2a3347", color: "#f0f2f7",
                  borderRadius: 8, padding: "10px 14px", fontSize: 13, fontFamily: "'JetBrains Mono', monospace",
                  outline: "none",
                }}
              />
            </div>
            <div className="flex gap-3">
              <button style={{ flex: 1, padding: "10px", borderRadius: 8, background: "#e50914", border: "none", color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'Inter', sans-serif" }}>
                Carregar Playlist
              </button>
              <button style={{ padding: "10px 16px", borderRadius: 8, background: "#141821", border: "1px solid #1f2535", color: "#8892a4", fontSize: 13, cursor: "pointer", fontFamily: "'Inter', sans-serif" }}>
                Importar Arquivo
              </button>
            </div>
            <div className="mt-4 p-3 rounded-lg" style={{ background: "rgba(0,210,100,0.08)", border: "1px solid rgba(0,210,100,0.2)" }}>
              <div style={{ fontSize: 12, color: "#00d264" }}>✓ Playlist ativa — 2.456 canais carregados</div>
              <div style={{ fontSize: 11, color: "#4a5568", marginTop: 2 }}>Última atualização: hoje às 18:30</div>
            </div>
          </div>
        )}

        {tab === "sobre" && (
          <div style={{ maxWidth: 540 }}>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 20, color: "#f0f2f7", marginBottom: 24 }}>Sobre</h2>
            <div className="flex items-center gap-4 p-5 rounded-xl mb-6" style={{ background: "#0e1118", border: "1px solid #1f2535" }}>
              <div className="flex items-center justify-center rounded-xl" style={{ width: 56, height: 56, background: "#e50914" }}>
                <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
                  <path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12zm-5-6l-7 4V7l7 4z"/>
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 20, color: "#f0f2f7" }}>IPTVPro</div>
                <div style={{ fontSize: 13, color: "#4a5568" }}>Versão 3.2.1 — Build 2026.09.08</div>
              </div>
            </div>
            {[
              { label: "Versão do App", value: "3.2.1" },
              { label: "Plano", value: "Premium" },
              { label: "Canais disponíveis", value: "2.456" },
              { label: "Filmes e Séries", value: "18.000+" },
              { label: "Servidor", value: "Brasil — Latência 12ms" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between py-3" style={{ borderBottom: "1px solid #1f2535" }}>
                <span style={{ fontSize: 13, color: "#8892a4" }}>{item.label}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#f0f2f7", fontFamily: "'JetBrains Mono', monospace" }}>{item.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
