import React, { useMemo } from "react";

export default function Snowfall({ count = 55 }) {
  const flakes = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const left = Math.random() * 100;
      const size = 6 + Math.random() * 10;
      const duration = 6 + Math.random() * 9;
      const delay = Math.random() * 6;
      const opacity = 0.25 + Math.random() * 0.5;
      return { i, left, size, duration, delay, opacity };
    });
  }, [count]);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {flakes.map((f) => (
        <span
          key={f.i}
          style={{
            position: "absolute",
            top: -20,
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            borderRadius: 999,
            background: `rgba(255,255,255,0.95)`,
            boxShadow: "0 6px 18px rgba(15,23,42,.12)",
            filter: "blur(.2px)",
            animation: `snowFall ${f.duration}s linear ${f.delay}s infinite`,
          }}
        />
      ))}

      <style>{`
        @keyframes snowFall {
          0%   { transform: translateY(-30px) translateX(0); }
          100% { transform: translateY(110vh) translateX(30px); }
        }
      `}</style>
    </div>
  );
}
