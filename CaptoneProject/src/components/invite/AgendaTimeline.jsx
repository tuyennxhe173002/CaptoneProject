import React from "react";
import Section from "../common/Section";
import GlowCard from "../common/GlowCard";

export default function AgendaTimeline({ agenda }) {
  return (
    <Section id="agenda" title="Lịch trình" subtitle="Timeline chương trình">
      <div className="row g-4">
        {agenda.map((a, idx) => (
          <div className="col-12 col-md-6" key={idx}>
            <GlowCard>
              <div className="d-flex align-items-start justify-content-between gap-3">
                <div>
                  <div className="section-title text-sm opacity-75">Mốc {idx + 1}</div>
                  <div className="text-2xl font-extrabold mt-1">{a.title}</div>
                  <div className="opacity-80 mt-2">{a.desc}</div>
                </div>
                <div className="px-3 py-2 rounded-pill"
                     style={{ background: "rgba(6,95,70,.22)", border: "1px solid rgba(6,95,70,.35)" }}>
                  <b>{a.time}</b>
                </div>
              </div>
            </GlowCard>
          </div>
        ))}
      </div>
    </Section>
  );
}
