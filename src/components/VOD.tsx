import { useState } from "react";
import { VOD_MOVIES, VOD_SERIES } from "../data/channels";

type Tab = "filmes" | "series";
type Genre = "Todos" | "Ação" | "Drama" | "Comédia" | "Sci-Fi" | "Terror" | "Animação";

const GENRES: Genre[] = ["Todos", "Ação", "Drama", "Comédia", "Sci-Fi", "Terror", "Animação"];

interface MediaItem {
  id: number;
  title: string;
  year: number;
  genre: string;
  rating: number;
  thumbnail: string;
  quality: string;
  isPremium: boolean;
  isNew: boolean;
  duration?: string;
  seasons?: number;
}

function MediaCard({ item }: { item: MediaItem }) {
  const [hovered, setHovered] = useState(false);

  const qualityColors: Record<string, string> = {
    "4K": "#f5c518",
    FHD: "#1a73e8",
    HD: "#00d264",
  };

  return (
    <div
      className="relative rounded-xl overflow-hidden cursor-pointer transition-all duration-300"
      style={{
        background: "#0e1118",
        transform: hovered ? "scale(1.04) translateY(-4px)" : "scale(1)",
        boxShadow: hovered ? "0 20px 40px rgba(0,0,0,0.6)" : "none",
        zIndex: hovered ? 10 : 1,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Poster */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "2/3" }}>
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? "scale(1.08)" : "scale(1)" }}
        />
        <div className="absolute inset-0" style={{ background: hovered ? "rgba(0,0,0,0.4)" : "transparent", transition: "background 0.3s" }} />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {item.isNew && (
            <span style={{ fontSize: 9, fontWeight: 700, background: "#e50914", color: "white", padding: "2px 6px", borderRadius: 3, letterSpacing: "0.05em" }}>NOVO</span>
          )}
          {item.isPremium && (
            <span style={{ fontSize: 9, fontWeight: 700, background: "#f5c518", color: "#000", padding: "2px 6px", borderRadius: 3 }}>PRO</span>
          )}
        </div>

        <div className="absolute top-2 right-2">
          <span style={{ fontSize: 9, fontWeight: 700, color: qualityColors[item.quality] || "#8892a4", background: "rgba(0,0,0,0.7)", padding: "2px 5px", borderRadius: 3, fontFamily: "'JetBrains Mono', monospace" }}>
            {item.quality}
          </span>
        </div>

        {/* Play button on hover */}
        {hovered && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex items-center justify-center rounded-full" style={{ width: 52, height: 52, background: "#e50914", boxShadow: "0 0 20px rgba(229,9,20,0.5)" }}>
              <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6" style={{ marginLeft: 3 }}>
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 13, color: "#f0f2f7", marginBottom: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {item.title}
        </div>
        <div className="flex items-center justify-between">
          <span style={{ fontSize: 11, color: "#4a5568" }}>{item.year}</span>
          <div className="flex items-center gap-1">
            <svg viewBox="0 0 24 24" fill="#f5c518" className="w-3 h-3">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
            </svg>
            <span style={{ fontSize: 11, fontWeight: 600, color: "#f0f2f7", fontFamily: "'JetBrains Mono', monospace" }}>{item.rating}</span>
          </div>
        </div>
        {"duration" in item && item.duration && (
          <div style={{ fontSize: 10, color: "#4a5568", marginTop: 2 }}>{item.duration}</div>
        )}
        {"seasons" in item && item.seasons && (
          <div style={{ fontSize: 10, color: "#4a5568", marginTop: 2 }}>{item.seasons} temporada{item.seasons > 1 ? "s" : ""}</div>
        )}
      </div>
    </div>
  );
}

export default function VOD() {
  const [tab, setTab] = useState<Tab>("filmes");
  const [genre, setGenre] = useState<Genre>("Todos");

  const items = tab === "filmes" ? VOD_MOVIES : VOD_SERIES;

  return (
    <div className="h-full overflow-y-auto scroll-hidden" style={{ background: "#080a0f" }}>
      {/* Hero banner */}
      <div className="relative overflow-hidden" style={{ height: 280 }}>
        <img
          src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1400&h=400&fit=crop&auto=format"
          alt="Featured"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(8,10,15,0.95) 0%, rgba(8,10,15,0.6) 50%, transparent 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, #080a0f 0%, transparent 50%)" }} />

        <div className="absolute bottom-8 left-8">
          <div className="flex items-center gap-2 mb-3">
            <span style={{ fontSize: 10, fontWeight: 700, background: "#e50914", color: "white", padding: "3px 8px", borderRadius: 4, letterSpacing: "0.1em" }}>EM DESTAQUE</span>
            <span style={{ fontSize: 10, color: "#00d264", fontWeight: 600 }}>● DISPONÍVEL</span>
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 36, color: "white", lineHeight: 1.1, marginBottom: 8 }}>
            House of the Dragon
          </h1>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", maxWidth: 400, lineHeight: 1.6, marginBottom: 16 }}>
            Temporada 3 — A guerra civil Targaryen atinge seu ápice enquanto dragões rasgam os céus de Westeros.
          </p>
          <div className="flex items-center gap-3">
            <button style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 24px", borderRadius: 8, background: "#e50914", border: "none", color: "white", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'Outfit', sans-serif" }}>
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" style={{ marginLeft: -2 }}>
                <path d="M8 5v14l11-7z"/>
              </svg>
              Assistir Agora
            </button>
            <button style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 8, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", color: "white", fontWeight: 600, fontSize: 13, cursor: "pointer", backdropFilter: "blur(8px)", fontFamily: "'Inter', sans-serif" }}>
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
              </svg>
              Trailer
            </button>
          </div>
        </div>
      </div>

      <div className="px-6 py-4">
        {/* Tabs */}
        <div className="flex items-center gap-6 mb-6" style={{ borderBottom: "1px solid #1f2535", paddingBottom: 12 }}>
          {(["filmes", "series"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                background: "none",
                border: "none",
                color: tab === t ? "#f0f2f7" : "#4a5568",
                fontFamily: "'Outfit', sans-serif",
                fontWeight: tab === t ? 700 : 400,
                fontSize: 16,
                cursor: "pointer",
                paddingBottom: 12,
                borderBottom: tab === t ? "2px solid #e50914" : "2px solid transparent",
                marginBottom: -13,
                textTransform: "capitalize",
                letterSpacing: "-0.2px",
              }}
            >
              {t === "filmes" ? "Filmes" : "Séries"}
            </button>
          ))}

          <div className="flex gap-1 ml-auto">
            {GENRES.map((g) => (
              <button
                key={g}
                onClick={() => setGenre(g)}
                style={{
                  background: genre === g ? "#e50914" : "#141821",
                  border: "none",
                  color: genre === g ? "white" : "#8892a4",
                  fontSize: 12,
                  fontWeight: genre === g ? 600 : 400,
                  padding: "4px 12px",
                  borderRadius: 20,
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))" }}
        >
          {items.map((item) => (
            <MediaCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
