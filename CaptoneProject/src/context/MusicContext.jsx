import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

const MusicContext = createContext(null);

export function MusicProvider({ children }) {
  const audioRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.35);

  const src = "/music/christmas.mp3"; // ✅ đặt file vào public/music/christmas.mp3

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;
    setReady(true);

    return () => {
      try { audio.pause(); } catch {}
      audioRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
  }, [volume]);

  const api = useMemo(() => {
    return {
      ready,
      playing,
      volume,
      setVolume,
      async toggle() {
        const a = audioRef.current;
        if (!a) return;

        // Autoplay thường bị chặn -> toggle chỉ chạy khi user bấm
        if (!playing) {
          try {
            await a.play();
            setPlaying(true);
          } catch {
            // nếu bị chặn, giữ false
            setPlaying(false);
          }
        } else {
          a.pause();
          setPlaying(false);
        }
      },
      stop() {
        const a = audioRef.current;
        if (!a) return;
        a.pause();
        a.currentTime = 0;
        setPlaying(false);
      },
    };
  }, [ready, playing, volume]);

  return <MusicContext.Provider value={api}>{children}</MusicContext.Provider>;
}

export function useMusic() {
  return useContext(MusicContext);
}
