import { useState, useRef, useEffect } from "react";
import { Channel } from "../data/channels";

interface Props {
  channel: Channel;
  onClose?: () => void;
}

export default function VideoPlayer({ channel, onClose }: Props) {
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(80);
  const [progress, setProgress] = useState(35);
  const [showControls, setShowControls] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetHideTimer = () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    setShowControls(true);
    hideTimer.current = setTimeout(() => setShowControls(false), 3000);
  };

  useEffect(() => {
    resetHideTimer();
    return () => { if (hideTimer.current) clearTimeout(hideTimer.current); };
  }, []);

  // Simulate progress
  useEffect(() => {
    if (!playing) return;
    const iv = setInterval(() => setProgress((p) => Math.min(p + 0.1, 100)), 500);
    return () => clearInterval(iv);
  }, [playing]);

  const qualityColors: Record<string, string> = {
    "4K": "#f5c518",
    FHD: "#1a73e8",
    HD: "#00d264",
    SD: "#8892a4",
  };

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl"
      style={{ background: "#000", aspectRatio: "16/9", cursor: showControls ? "default" : "none" }}
      onMouseMove={resetHideTimer}
      onClick={() => setPlaying(!playing)}
    >
      {/* Thumbnail / video bg */}
      <img
        src={channel.thumbnail}
        alt={channel.name}
        className="w-full h-full object-cover"
        style={{ opacity: 0.85 }}
        draggable={false}
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.8) 0%, transparent 40%, transparent 70%, rgba(0,0,0,0.5) 100%)" }} />

      {/* Paused indicator */}
      {!playing && (
        <div className="absolute inset-0 flex items-center justify-center" style={{ zIndex: 2 }}>
          <div className="flex items-center justify-center rounded-full" style={{ width: 72, height: 72, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}>
            <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8" style={{ marginLeft: 4 }}>
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        </div>
      )}

      {/* Top bar */}
      <div
        className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 py-3 transition-opacity duration-300"
        style={{ zIndex: 3, opacity: showControls ? 1 : 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2">
          <span
            className="px-2 py-0.5 rounded text-xs font-bold"
            style={{ background: qualityColors[channel.quality] || "#8892a4", color: "#000", fontFamily: "'JetBrains Mono', monospace" }}
          >
            {channel.quality}
          </span>
          {channel.isLive && (
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded" style={{ background: "#e50914" }}>
              <span className="live-dot w-1.5 h-1.5 rounded-full bg-white"></span>
              <span style={{ fontSize: 10, fontWeight: 700, color: "white", letterSpacing: "0.1em" }}>AO VIVO</span>
            </div>
          )}
          <span style={{ fontSize: 13, fontWeight: 600, color: "white" }}>{channel.name}</span>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            style={{ width: 28, height: 28, borderRadius: 6, background: "rgba(0,0,0,0.5)", border: "none", color: "white", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </button>
        )}
      </div>

      {/* Program info */}
      <div
        className="absolute left-4 bottom-16 transition-opacity duration-300"
        style={{ zIndex: 3, opacity: showControls ? 1 : 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginBottom: 2 }}>AGORA</div>
        <div style={{ fontSize: 14, fontWeight: 600, color: "white", fontFamily: "'Outfit', sans-serif" }}>{channel.currentProgram}</div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>A seguir: {channel.nextProgram}</div>
      </div>

      {/* Controls */}
      <div
        className="absolute bottom-0 left-0 right-0 px-4 pb-3 transition-opacity duration-300"
        style={{ zIndex: 3, opacity: showControls ? 1 : 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Progress */}
        {!channel.isLive && (
          <div className="mb-2">
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="progress-bar w-full"
              style={{ "--progress": `${progress}%` } as React.CSSProperties}
            />
          </div>
        )}
        {channel.isLive && (
          <div className="mb-2 h-1 rounded-full overflow-hidden" style={{ background: "#2a3347" }}>
            <div className="h-full rounded-full" style={{ width: `${progress}%`, background: "#e50914" }}></div>
          </div>
        )}
        <div className="flex items-center gap-3">
          {/* Play/Pause */}
          <button
            onClick={() => setPlaying(!playing)}
            style={{ color: "white", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", padding: 0 }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              {playing
                ? <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                : <path d="M8 5v14l11-7z"/>}
            </svg>
          </button>

          {/* Volume */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMuted(!muted)}
              style={{ color: "white", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", padding: 0 }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                {muted || volume === 0
                  ? <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                  : volume < 50
                  ? <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/>
                  : <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>}
              </svg>
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={muted ? 0 : volume}
              onChange={(e) => { setVolume(Number(e.target.value)); setMuted(false); }}
              className="progress-bar"
              style={{ width: 70, "--progress": `${muted ? 0 : volume}%` } as React.CSSProperties}
            />
          </div>

          <div style={{ flex: 1 }} />

          {/* Fullscreen */}
          <button
            onClick={() => setFullscreen(!fullscreen)}
            style={{ color: "white", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", padding: 0 }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              {fullscreen
                ? <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/>
                : <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>}
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
