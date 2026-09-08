import { useState } from "react";
import { CHANNELS } from "../data/channels";

const HOURS = Array.from({ length: 18 }, (_, i) => i + 6); // 6:00 to 23:00

interface Program {
  title: string;
  start: number;
  duration: number;
  isCurrent: boolean;
  isLive: boolean;
}

function generatePrograms(channelId: number): Program[] {
  const programs: Program[] = [];
  const titles = [
    "Telejornal Matinal",
    "Esporte Total",
    "Filme do Dia",
    "Novela",
    "Jornal Nacional",
    "Show de Talentos",
    "Documentário",
    "Série Internacional",
    "Show de Humor",
    "Jornalismo Esportivo",
    "Reality Show",
    "Entrevistas",
  ];
  let hour = 6;
  while (hour < 24) {
    const duration = [0.5, 1, 1.5, 2, 2.5][Math.floor(Math.random() * 5)];
    const currentHour = new Date().getHours() + new Date().getMinutes() / 60;
    programs.push({
      title: titles[(channelId + programs.length) % titles.length],
      start: hour,
      duration,
      isCurrent: currentHour >= hour && currentHour < hour + duration,
      isLive: channelId <= 6,
    });
    hour += duration;
  }
  return programs;
}

const HOURS_PER_VISIBLE = 6;
const CELL_WIDTH = 120;

export default function EPGGuide() {
  const [startHour, setStartHour] = useState(Math.max(6, new Date().getHours() - 1));
  const currentHour = new Date().getHours() + new Date().getMinutes() / 60;

  const visibleChannels = CHANNELS.slice(0, 10);

  return (
    <div className="h-full flex flex-col overflow-hidden" style={{ background: "#080a0f" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 flex-shrink-0" style={{ borderBottom: "1px solid #1f2535" }}>
        <div>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 18, color: "#f0f2f7" }}>Guia de Programação</h2>
          <p style={{ fontSize: 12, color: "#4a5568", marginTop: 2 }}>
            {new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStartHour((h) => Math.max(6, h - 1))}
            style={{ width: 32, height: 32, borderRadius: 8, background: "#141821", border: "1px solid #1f2535", color: "#8892a4", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
          </button>
          <div style={{ fontSize: 13, color: "#f0f2f7", fontFamily: "'JetBrains Mono', monospace", minWidth: 80, textAlign: "center" }}>
            {String(startHour).padStart(2, "0")}:00 – {String(startHour + HOURS_PER_VISIBLE).padStart(2, "0")}:00
          </div>
          <button
            onClick={() => setStartHour((h) => Math.min(18, h + 1))}
            style={{ width: 32, height: 32, borderRadius: 8, background: "#141821", border: "1px solid #1f2535", color: "#8892a4", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
          </button>
          <button
            onClick={() => setStartHour(new Date().getHours())}
            style={{ padding: "6px 14px", borderRadius: 8, background: "#e50914", border: "none", color: "white", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "'Inter', sans-serif" }}
          >
            Agora
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Timeline header */}
        <div className="flex flex-shrink-0" style={{ borderBottom: "1px solid #1f2535" }}>
          {/* Channel label space */}
          <div style={{ width: 180, flexShrink: 0, background: "#0e1118" }} />
          {/* Hours */}
          <div className="flex overflow-hidden" style={{ flex: 1 }}>
            {HOURS.slice(startHour - 6, startHour - 6 + HOURS_PER_VISIBLE + 1).map((h) => (
              <div
                key={h}
                style={{ width: CELL_WIDTH, flexShrink: 0, padding: "8px 10px", background: "#0e1118", borderLeft: "1px solid #1f2535" }}
              >
                <span style={{ fontSize: 11, color: h === Math.floor(currentHour) ? "#e50914" : "#4a5568", fontFamily: "'JetBrains Mono', monospace", fontWeight: h === Math.floor(currentHour) ? 700 : 400 }}>
                  {String(h).padStart(2, "0")}:00
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* EPG rows */}
        <div className="flex-1 overflow-y-auto scroll-hidden">
          {visibleChannels.map((ch) => {
            const programs = generatePrograms(ch.id);
            return (
              <div key={ch.id} className="flex" style={{ borderBottom: "1px solid #1f2535", minHeight: 60 }}>
                {/* Channel info */}
                <div
                  className="flex items-center gap-2 px-3 flex-shrink-0"
                  style={{ width: 180, background: "#0e1118", borderRight: "1px solid #1f2535" }}
                >
                  <div className="rounded overflow-hidden flex-shrink-0" style={{ width: 36, height: 24, background: "#141821" }}>
                    <img src={ch.thumbnail} alt={ch.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#c4cad4", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{ch.name}</div>
                    {ch.isLive && (
                      <div className="flex items-center gap-1">
                        <span className="live-dot w-1.5 h-1.5 rounded-full" style={{ background: "#00d264", display: "inline-block" }}></span>
                        <span style={{ fontSize: 9, color: "#00d264", fontWeight: 600 }}>AO VIVO</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Program cells */}
                <div className="flex overflow-hidden relative" style={{ flex: 1 }}>
                  {/* Current time indicator */}
                  {currentHour >= startHour && currentHour <= startHour + HOURS_PER_VISIBLE && (
                    <div
                      className="absolute top-0 bottom-0 pointer-events-none"
                      style={{
                        left: ((currentHour - startHour) / HOURS_PER_VISIBLE) * (CELL_WIDTH * HOURS_PER_VISIBLE),
                        width: 2,
                        background: "#e50914",
                        zIndex: 10,
                        boxShadow: "0 0 6px rgba(229,9,20,0.6)",
                      }}
                    />
                  )}

                  {programs
                    .filter((p) => p.start + p.duration > startHour && p.start < startHour + HOURS_PER_VISIBLE)
                    .map((p, i) => {
                      const clampedStart = Math.max(p.start, startHour);
                      const clampedEnd = Math.min(p.start + p.duration, startHour + HOURS_PER_VISIBLE);
                      const left = ((clampedStart - startHour) / HOURS_PER_VISIBLE) * (CELL_WIDTH * HOURS_PER_VISIBLE);
                      const width = ((clampedEnd - clampedStart) / HOURS_PER_VISIBLE) * (CELL_WIDTH * HOURS_PER_VISIBLE);
                      return (
                        <div
                          key={i}
                          className="absolute top-1 bottom-1 rounded-lg px-2 py-1 cursor-pointer transition-all-smooth overflow-hidden"
                          style={{
                            left,
                            width: width - 4,
                            background: p.isCurrent ? "rgba(229,9,20,0.15)" : "rgba(28,33,48,0.8)",
                            border: p.isCurrent ? "1px solid rgba(229,9,20,0.4)" : "1px solid #1f2535",
                            borderLeft: p.isCurrent ? "3px solid #e50914" : "1px solid #1f2535",
                          }}
                        >
                          <div style={{ fontSize: 11, fontWeight: p.isCurrent ? 600 : 400, color: p.isCurrent ? "#f0f2f7" : "#8892a4", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {p.title}
                          </div>
                          <div style={{ fontSize: 9, color: p.isCurrent ? "#8892a4" : "#4a5568", fontFamily: "'JetBrains Mono', monospace", marginTop: 1 }}>
                            {String(Math.floor(p.start)).padStart(2, "0")}:{p.start % 1 === 0 ? "00" : "30"} – {String(Math.floor(p.start + p.duration)).padStart(2, "0")}:{(p.start + p.duration) % 1 === 0 ? "00" : "30"}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
