import React from "react";
import Section from "../common/Section";
import GlowCard from "../common/GlowCard";

export default function LocationMap({ event }) {
  // ✅ Map dạng query để “copy chạy ngay”.
  // Bạn có thể thay bằng link embed campus cụ thể.
  const q = encodeURIComponent(`${event.location.name} ${event.location.address}`);
  const src = `https://www.google.com/maps?q=${q}&output=embed`;

  return (
    <Section id="location" title="Địa điểm" subtitle="Hẹn gặp bạn tại FPT University">
      <div className="row g-4">
        <div className="col-12 col-lg-5">
          <GlowCard className="h-100">
            <div className="section-title text-sm opacity-75">Thông tin</div>
            <div className="text-2xl font-extrabold mt-2">{event.location.name}</div>
            <div className="opacity-80 mt-2">{event.location.address}</div>
            <div className="opacity-75 mt-3">
              Gợi ý: Bạn nên đến sớm để gửi xe và tìm phòng thuận tiện.
            </div>
          </GlowCard>
        </div>

        <div className="col-12 col-lg-7">
          <div className="glass rounded-4 overflow-hidden shadow">
            <iframe
              title="map"
              src={src}
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
