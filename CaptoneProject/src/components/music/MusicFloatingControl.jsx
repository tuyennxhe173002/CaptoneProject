import React from "react";
import { Button } from "react-bootstrap";
import { Music, Pause, Play, Volume2 } from "lucide-react";
import { useMusic } from "../../context/MusicContext";

export default function MusicFloatingControl() {
  const music = useMusic();

  return (
    <div
      className="fixed bottom-4 right-4 z-[9999] pointer-events-auto"
      style={{ userSelect: "none" }}
    >
      <div
        className="glass rounded-pill px-3 py-2 shadow d-flex align-items-center gap-2"
        style={{
          minWidth: 290,
          backdropFilter: "blur(12px)",
          background: "rgba(255,255,255,.85)",
        }}
      >
        {/* ICON */}
        <div className="d-flex align-items-center gap-2">
          <div
            className="rounded-circle d-flex align-items-center justify-content-center"
            style={{
              width: 38,
              height: 38,
              background: "rgba(245,158,11,.18)",
              border: "1px solid rgba(15,23,42,.10)",
            }}
            title="Nhạc nền Giáng Sinh 🎄"
          >
            <Music size={18} />
          </div>

          {/* PLAY / PAUSE */}
          <Button
            onClick={() => music?.toggle?.()}
            className="rounded-pill border-0"
            style={{
              background: music?.playing
                ? "rgba(22,163,74,.95)"
                : "rgba(220,38,38,.95)",
              color: "white",
              padding: "8px 14px",
            }}
            title="Bật / tắt nhạc"
          >
            <span className="d-inline-flex align-items-center gap-2">
              {music?.playing ? <Pause size={18} /> : <Play size={18} />}
              {music?.playing ? "Pause" : "Play"}
            </span>
          </Button>
        </div>

        {/* VOLUME */}
        <div className="d-flex align-items-center gap-2 ms-auto">
          <Volume2 size={18} opacity={0.75} />
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={music?.volume ?? 0.35}
            onChange={(e) => music?.setVolume?.(Number(e.target.value))}
            style={{ width: 110 }}
            aria-label="Volume"
          />
        </div>
      </div>

      {/* NOTE */}
      <div
        className="mt-2 text-end"
        style={{ fontSize: 12, opacity: 0.65 }}
      >
        * Trình duyệt có thể chặn autoplay → bấm Play để bật 🎶
      </div>
    </div>
  );
}
