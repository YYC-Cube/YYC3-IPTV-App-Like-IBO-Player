import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { M3UChannel } from "../lib/m3uParser";

interface Props {
  channel: M3UChannel;
}

export default function HlsPlayer({ channel }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(80);
  const [showControls, setShowControls] = useState(true);
  const [buffering, setBuffering] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetHide = () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    setShowControls(true);
    hideTimer.current = setTimeout(() => setShowControls(false), 3500);
  };

  useEffect(() => {
    resetHide();
    return () => { if (hideTimer.current) clearTimeout(hideTimer.current); };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    setError(null);
    setBuffering(true);

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    const url = channel.url;

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 30,
      });
      hlsRef.current = hls;

      hls.loadSource(url);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setBuffering(false);
        if (playing) video.play().catch(() => {});
      });

      hls.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal) {
          if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
            setError("Erro de rede — verifique a conexão ou tente outro canal");
          } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
            hls.recoverMediaError();
          } else {
            setError("Erro ao reproduzir o stream");
          }
          setBuffering(false);
        }
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Safari native HLS
      video.src = url;
      video.addEventListener("loadedmetadata", () => {
        setBuffering(false);
        video.play().catch(() => {});
      });
    } else {
      // Try direct for .ts / mp4
      video.src = url;
      setBuffering(false);
    }

    return () => {
      if (hlsRef.current) { hlsRef.current.destroy(); hlsRef.current = null; }
    };
  }, [channel.url]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) video.play().catch(() => {});
    else video.pause();
  }, [playing]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = muted ? 0 : volume / 100;
    video.muted = muted;
  }, [volume, muted]);

  const qualityColor: Record<string, string> = {
    "4K": "#f5c518", FHD: "#1a73e8", HD: "#00d264", SD: "#8892a4",
  };

  return (
    <div
      className="relative w-full rounded-xl overflow-hidden"
      style={{ background: "#000", aspectRatio: "16/9", cursor: showControls ? "default" : "none" }}
      onMouseMove={resetHide}
    >
      <video
        ref={videoRef}
        className="w-full h-full object-contain"
        playsInline
        onClick={() => setPlaying((p) => !p)}
        onWaiting={() => setBuffering(true)}
        onPlaying={() => setBuffering(false)}
        onError={() => { setError("Erro ao reproduzir o stream"); setBuffering(false); }}
      />

      {/* Buffering spinner */}
      {buffering && !error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ background: "rgba(0,0,0,0.7)" }}>
          <div
            style={{ width: 40, height: 40, border: "3px solid rgba(255,255,255,0.1)", borderTop: "3px solid #e50914", borderRadius: "50%", animation: "spin 0.8s linear infinite" }}
          />
          <div style={{ color: "#8892a4", fontSize: 12, marginTop: 12 }}>Carregando stream...</div>
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ background: "rgba(0,0,0,0.85)" }}>
          <svg viewBox="0 0 24 24" fill="#e50914" style={{ width: 40, height: 40, marginBottom: 12 }}>
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
          </svg>
          <div style={{ color: "#f0f2f7", fontSize: 14, fontWeight: 600, marginBottom: 6 }}>Stream indisponível</div>
          <div style={{ color: "#8892a4", fontSize: 12, textAlign: "center", maxWidth: 280, lineHeight: 1.5 }}>{error}</div>
          <button
            onClick={() => { setError(null); setBuffering(true); const v = videoRef.current; if (v) { v.load(); v.play().catch(() => {}); } }}
            style={{ marginTop: 16, padding: "8px 20px", borderRadius: 8, background: "#e50914", border: "none", color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
          >
            Tentar novamente
          </button>
        </div>
      )}

      {/* Paused overlay */}
      {!playing && !buffering && !error && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.35)" }}
          onClick={() => setPlaying(true)}
        >
          <div className="flex items-center justify-center rounded-full" style={{ width: 64, height: 64, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}>
            <svg viewBox="0 0 24 24" fill="white" style={{ width: 30, height: 30, marginLeft: 4 }}>
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        </div>
      )}

      {/* Top bar */}
      <div
        className="absolute top-0 left-0 right-0 flex items-center gap-2 px-4 py-3 transition-opacity duration-300"
        style={{ zIndex: 5, opacity: showControls ? 1 : 0, background: "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, transparent 100%)" }}
      >
        {channel.logo && (
          <img src={channel.logo} alt="" style={{ width: 28, height: 28, borderRadius: 4, objectFit: "contain", background: "rgba(255,255,255,0.1)" }} onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
        )}
        <span style={{ fontSize: 13, fontWeight: 600, color: "white" }}>{channel.name}</span>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded ml-1" style={{ background: "#e50914" }}>
          <span className="live-dot w-1.5 h-1.5 rounded-full bg-white"></span>
          <span style={{ fontSize: 9, fontWeight: 700, color: "white", letterSpacing: "0.1em" }}>AO VIVO</span>
        </div>
        <span style={{ marginLeft: "auto", fontSize: 9, fontWeight: 700, color: qualityColor[channel.quality] || "#8892a4", fontFamily: "'JetBrains Mono', monospace" }}>
          {channel.quality}
        </span>
      </div>

      {/* Bottom controls */}
      <div
        className="absolute bottom-0 left-0 right-0 px-4 pb-3 pt-8 transition-opacity duration-300"
        style={{ zIndex: 5, opacity: showControls ? 1 : 0, background: "linear-gradient(0deg, rgba(0,0,0,0.8) 0%, transparent 100%)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Live bar */}
        <div className="mb-2 h-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }}>
          <div className="h-full rounded-full" style={{ width: "100%", background: "#e50914" }} />
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setPlaying((p) => !p)} style={{ color: "white", background: "none", border: "none", cursor: "pointer", display: "flex", padding: 0 }}>
            <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 22, height: 22 }}>
              {playing ? <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/> : <path d="M8 5v14l11-7z"/>}
            </svg>
          </button>
          {/* Volume */}
          <button onClick={() => setMuted((m) => !m)} style={{ color: "white", background: "none", border: "none", cursor: "pointer", display: "flex", padding: 0 }}>
            <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 18, height: 18 }}>
              {muted ? <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
               : <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>}
            </svg>
          </button>
          <input
            type="range" min="0" max="100" value={muted ? 0 : volume}
            onChange={(e) => { setVolume(+e.target.value); setMuted(false); }}
            className="progress-bar"
            style={{ width: 72, "--progress": `${muted ? 0 : volume}%` } as React.CSSProperties}
          />
          <div style={{ flex: 1, color: "#8892a4", fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>
            {channel.group}
          </div>
        </div>
      </div>
    </div>
  );
}
