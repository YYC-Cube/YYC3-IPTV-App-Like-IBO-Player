import { useState } from "react";
import { VOD_MOVIES, VOD_SERIES } from "../data/channels";

export default function Search() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "movies" | "series">("all");

  const allItems = [
    ...VOD_MOVIES.map((m) => ({ ...m, type: "movies" as const, category: m.genre })),
    ...VOD_SERIES.map((s) => ({ ...s, type: "series" as const, category: s.genre })),
  ];

  const results = query.length >= 2
    ? allItems.filter((item) => {
        const matchQuery = item.title.toLowerCase().includes(query.toLowerCase());
        const matchFilter = filter === "all" ? true : item.type === filter;
        return matchQuery && matchFilter;
      })
    : [];

  return (
    <div className="h-full overflow-y-auto scroll-hidden px-8 py-6" style={{ background: "#080a0f" }}>
      <div className="max-w-2xl mx-auto mb-6">
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl" style={{ background: "#0e1118", border: "1px solid #1f2535" }}>
          <svg viewBox="0 0 24 24" fill="#4a5568" className="w-5 h-5 flex-shrink-0">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar filmes e séries..."
            style={{ background: "none", border: "none", outline: "none", color: "#f0f2f7", fontSize: 16, fontFamily: "'Inter', sans-serif", width: "100%", fontWeight: 300 }}
          />
          {query && (
            <button onClick={() => setQuery("")} style={{ background: "#1c2130", border: "none", color: "#8892a4", width: 24, height: 24, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
            </button>
          )}
        </div>
        <div className="flex gap-2 mt-3">
          {([["all", "Tudo"], ["movies", "Filmes"], ["series", "Séries"]] as const).map(([val, label]) => (
            <button key={val} onClick={() => setFilter(val)} style={{ padding: "5px 14px", borderRadius: 20, background: filter === val ? "#e50914" : "#141821", border: filter === val ? "none" : "1px solid #1f2535", color: filter === val ? "white" : "#8892a4", fontSize: 12, fontWeight: filter === val ? 600 : 400, cursor: "pointer", fontFamily: "'Inter', sans-serif" }}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        {query.length >= 2 ? (
          results.length > 0 ? (
            <div className="flex flex-col gap-2">
              <div style={{ fontSize: 13, color: "#4a5568", marginBottom: 8 }}>{results.length} resultado{results.length !== 1 ? "s" : ""} para "{query}"</div>
              {results.map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all-smooth" style={{ background: "#0e1118", border: "1px solid #1f2535" }}>
                  <div className="rounded-lg overflow-hidden flex-shrink-0" style={{ width: 64, height: 44, background: "#141821" }}>
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#f0f2f7" }}>{item.title}</div>
                    <div style={{ fontSize: 12, color: "#8892a4", marginTop: 2 }}>{item.category} · {item.year}</div>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 600, color: item.type === "movies" ? "#1a73e8" : "#f5c518", background: item.type === "movies" ? "rgba(26,115,232,0.1)" : "rgba(245,197,24,0.1)", padding: "3px 8px", borderRadius: 4, flexShrink: 0 }}>
                    {item.type === "movies" ? "Filme" : "Série"}
                  </span>
                  <button style={{ width: 32, height: 32, borderRadius: 8, background: "#e50914", border: "none", color: "white", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" style={{ marginLeft: 2 }}>
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16" style={{ color: "#4a5568" }}>
              <p style={{ fontSize: 15 }}>Nenhum resultado encontrado</p>
            </div>
          )
        ) : (
          <>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#8892a4", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Categorias</div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Esportes", icon: "⚽", color: "#1a73e8" },
                { label: "Filmes", icon: "🎬", color: "#e50914" },
                { label: "Séries", icon: "📺", color: "#f5c518" },
                { label: "Notícias", icon: "📰", color: "#00d264" },
                { label: "Infantil", icon: "🎨", color: "#ff6b35" },
                { label: "Documentários", icon: "🌍", color: "#8892a4" },
              ].map((cat) => (
                <div key={cat.label} className="flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all-smooth" style={{ background: "#0e1118", border: "1px solid #1f2535" }}>
                  <span style={{ fontSize: 24 }}>{cat.icon}</span>
                  <span style={{ fontSize: 14, fontWeight: 600, color: "#c4cad4" }}>{cat.label}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
