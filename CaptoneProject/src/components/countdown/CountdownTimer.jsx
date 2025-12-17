import React from "react";
import useCountdown from "../../hooks/useCountdown";
import GlowCard from "../common/GlowCard";

function Unit({ label, value }) {
  return (
    <div className="text-center px-2">
      <div className="text-4xl md:text-5xl font-extrabold leading-none">
        {String(value).padStart(2, "0")}
      </div>
      <div className="opacity-75 text-xs mt-1 uppercase tracking-wider">{label}</div>
    </div>
  );
}

export default function CountdownTimer({ target }) {
  const c = useCountdown(target);

  return (
    <GlowCard className="rounded-4">
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
        <div>
          <div className="text-sm opacity-75">Đếm ngược đến thời điểm bắt đầu</div>
          <div className="text-xl md:text-2xl font-bold">
            {c.targetDT.toFormat("cccc, dd/LL/yyyy • HH:mm")} ({target.zone})
          </div>
        </div>

        {c.isPast ? (
          <div className="px-3 py-2 rounded-3"
               style={{ background: "rgba(6,95,70,.25)", border: "1px solid rgba(6,95,70,.35)" }}>
            Buổi bảo vệ đã diễn ra 🌟
          </div>
        ) : (
          <div className="d-flex gap-3">
            <Unit label="Ngày" value={c.days} />
            <Unit label="Giờ" value={c.hours} />
            <Unit label="Phút" value={c.minutes} />
            <Unit label="Giây" value={c.seconds} />
          </div>
        )}
      </div>
    </GlowCard>
  );
}
