import { useState, useEffect, useMemo } from "react";
import { M3UChannel, fetchPlaylist } from "../lib/m3uParser";
import HlsPlayer from "./HlsPlayer";

const PLAYLIST_URL =
  "http://xadrezonline.xyz/get.php?username=LanucioP2PLAYER&password=983486&type=m3u_plus&output=ts";

type LoadState = "idle" | "loading" | "done" | "error";

const qualityColors: Record<string, string> = {
  "4K": "#f5c518",
  FHD: "#1a73e8",
  HD: "#00d264",
  SD: "#8892a4",
};

function formatViewers(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);
}

export default function LiveTV() {
  const [channels, setChannels] = useState<M3UChannel[]>([]);
  const [loadState, setLoadState] = useState<LoadState>("idle");
  const [loadError, setLoadError] = useState("");
  const [selected, setSelected] = useState<M3UChannel | null>(null);
  const [search, setSearch] = useState("");
  const [activeGroup, setActiveGroup] = useState("Todos");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  useEffect(() => {
    setLoadState("loading");
    fetchPlaylist(PLAYLIST_URL)
      .then((chs) => {
        setChannels(chs);
        setSelected(chs[0] || null);
        setLoadState("done");
      })
      .catch((err) => {
        setLoadError(String(err?.message || err));
        setLoadState("error");
      });
  }, []);

  const groups = useMemo(() => {
    const g = new Set(channels.map((c) => c.group));
    return ["Todos", "Favoritos", ...Array.from(g).sort()];
  }, [channels]);

  const filtered = useMemo(() => {
    return channels.filter((c) => {
      const matchGroup =
        activeGroup === "Todos"
          ? true
          : activeGroup === "Favoritos"
          ? favorites.has(c.id)
          : c.group === activeGroup;
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
      return matchGroup && matchSearch;
    });
  }, [channels, activeGroup, search, favorites]);

  const toggleFav = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  // Loading skeleton
  if (loadState === "loading") {
    return (
      <div className="flex h-full items-center justify-center flex-col gap-4" style={{ background: "#080a0f" }}>
        <div style={{ width: 48, height: 48, border: "3px solid #1f2535", borderTop: "3px solid #e50914", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        <div style={{ color: "#f0f2f7", fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 16 }}>Carregando playlist...</div>
        <div style={{ color: "#4a5568", fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>{PLAYLIST_URL.split("?")[0]}</div>
      </div>
    );
  }

  if (loadState === "error") {
    return (
      <div className="flex h-full items-center justify-center flex-col gap-4" style={{ background: "#080a0f" }}>
        <svg viewBox="0 0 24 24" fill="#e50914" style={{ width: 48, height: 48 }}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
        </svg>
        <div style={{ color: "#f0f2f7", fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 18 }}>Falha ao carregar playlist</div>
        <div style={{ color: "#8892a4", fontSize: 13, maxWidth: 420, textAlign: "center", lineHeight: 1.6 }}>{loadError}</div>
        <button
          onClick={() => { setLoadState("loading"); setLoadError(""); fetchPlaylist(PLAYLIST_URL).then((c) => { setChannels(c); setSelected(c[0]); setLoadState("done"); }).catch((e) => { setLoadError(String(e?.message || e)); setLoadState("error"); }); }}
          style={{ padding: "10px 24px", borderRadius: 8, background: "#e50914", border: "none", color: "white", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'Outfit', sans-serif" }}
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-full overflow-hidden">
      {/* Channel list */}
      <div className="flex flex-col flex-shrink-0 overflow-hidden" style={{ width: 300, borderRight: "1px solid #1f2535", background: "#0e1118" }}>
        {/* Search */}
        <div className="px-3 py-3" style={{ borderBottom: "1px solid #1f2535" }}>
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: "#141821", border: "1px solid #1f2535" }}>
            <svg viewBox="0 0 24 24" fill="#4a5568" className="w-4 h-4 flex-shrink-0">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Buscar em ${channels.length} canais...`}
              style={{ background: "none", border: "none", outline: "none", color: "#f0f2f7", fontSize: 13, width: "100%", fontFamily: "'Inter', sans-serif" }}
            />
            {search && (
              <button onClick={() => setSearch("")} style={{ background: "none", border: "none", color: "#4a5568", cursor: "pointer", padding: 0, display: "flex" }}>
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 14, height: 14 }}>
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Groups */}
        <div className="flex gap-1 px-3 py-2 overflow-x-auto scroll-hidden flex-shrink-0" style={{ borderBottom: "1px solid #1f2535" }}>
          {groups.slice(0, 10).map((g) => (
            <button
              key={g}
              onClick={() => setActiveGroup(g)}
              className="whitespace-nowrap px-3 py-1 rounded-full text-xs transition-all-smooth flex-shrink-0"
              style={{
                background: activeGroup === g ? "#e50914" : "#141821",
                color: activeGroup === g ? "white" : "#8892a4",
                border: "none",
                cursor: "pointer",
                fontWeight: activeGroup === g ? 600 : 400,
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Count */}
        <div className="px-3 py-1.5 flex-shrink-0" style={{ borderBottom: "1px solid #1f2535" }}>
          <span style={{ fontSize: 10, color: "#4a5568", fontFamily: "'JetBrains Mono', monospace" }}>
            {filtered.length} canal{filtered.length !== 1 ? "is" : ""}
          </span>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto scroll-hidden">
          {filtered.map((ch) => {
            const isActive = ch.id === selected?.id;
            const isFav = favorites.has(ch.id);
            return (
              <button
                key={ch.id}
                onClick={() => setSelected(ch)}
                className="w-full flex items-center gap-2 px-3 py-2.5 transition-all-smooth"
                style={{
                  background: isActive ? "rgba(229,9,20,0.08)" : "transparent",
                  border: "none",
                  borderLeft: isActive ? "3px solid #e50914" : "3px solid transparent",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                {/* Logo */}
                <div className="flex-shrink-0 rounded overflow-hidden flex items-center justify-center" style={{ width: 36, height: 28, background: "#141821" }}>
                  {ch.logo ? (
                    <img src={ch.logo} alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  ) : (
                    <svg viewBox="0 0 24 24" fill="#2a3347" style={{ width: 16, height: 16 }}>
                      <path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12zm-5-6l-7 4V7l7 4z"/>
                    </svg>
                  )}
                </div>

                {/* Name */}
                <div className="flex-1 min-w-0">
                  <div style={{ fontSize: 12, fontWeight: isActive ? 600 : 400, color: isActive ? "#f0f2f7" : "#c4cad4", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {ch.name}
                  </div>
                  <div style={{ fontSize: 10, color: "#4a5568", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {ch.group}
                  </div>
                </div>

                {/* Quality + fav */}
                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  <span style={{ fontSize: 9, fontWeight: 700, color: qualityColors[ch.quality], fontFamily: "'JetBrains Mono', monospace" }}>{ch.quality}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleFav(ch.id); }}
                    style={{ background: "none", border: "none", padding: 0, cursor: "pointer", color: isFav ? "#e50914" : "#2a3347" }}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 12, height: 12 }}>
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </button>
                </div>
              </button>
            );
          })}

          {filtered.length === 0 && (
            <div className="flex items-center justify-center py-12" style={{ color: "#4a5568", fontSize: 13 }}>
              Nenhum canal encontrado
            </div>
          )}
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden p-4 gap-4" style={{ background: "#080a0f" }}>
        {selected ? (
          <>
            <HlsPlayer key={selected.id} channel={selected} />

            {/* Info */}
            <div className="flex gap-4 flex-shrink-0">
              <div className="flex-1 rounded-xl p-4" style={{ background: "#0e1118", border: "1px solid #1f2535" }}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: "#f0f2f7" }}>{selected.name}</span>
                      <div className="flex items-center gap-1 px-2 py-0.5 rounded" style={{ background: "#e50914" }}>
                        <span className="live-dot w-1.5 h-1.5 rounded-full bg-white"></span>
                        <span style={{ fontSize: 9, fontWeight: 700, color: "white" }}>AO VIVO</span>
                      </div>
                    </div>
                    <div style={{ fontSize: 12, color: "#8892a4" }}>{selected.group}</div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleFav(selected.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
                      style={{ background: favorites.has(selected.id) ? "rgba(229,9,20,0.15)" : "#141821", color: favorites.has(selected.id) ? "#e50914" : "#8892a4", border: `1px solid ${favorites.has(selected.id) ? "rgba(229,9,20,0.3)" : "#1f2535"}`, cursor: "pointer", fontFamily: "'Inter', sans-serif" }}
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 13, height: 13 }}>
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                      {favorites.has(selected.id) ? "Favorito" : "Favoritar"}
                    </button>
                  </div>
                </div>
                <div style={{ fontSize: 11, color: "#4a5568", fontFamily: "'JetBrains Mono', monospace", wordBreak: "break-all" }}>
                  {selected.url.length > 80 ? selected.url.slice(0, 80) + "..." : selected.url}
                </div>
              </div>

              <div className="rounded-xl p-4 grid grid-cols-3 gap-4 flex-shrink-0" style={{ background: "#0e1118", border: "1px solid #1f2535", minWidth: 220 }}>
                {[
                  { label: "Qualidade", value: selected.quality, color: qualityColors[selected.quality] },
                  { label: "Canais", value: channels.length.toLocaleString("pt-BR"), color: "#8892a4" },
                  { label: "Status", value: "Online", color: "#00d264" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 15, fontWeight: 700, color: s.color }}>{s.value}</div>
                    <div style={{ fontSize: 10, color: "#4a5568", marginTop: 2 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center" style={{ color: "#4a5568" }}>
            Selecione um canal
          </div>
        )}
      </div>
    </div>
  );
}
