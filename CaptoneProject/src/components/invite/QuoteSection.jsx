import React from "react";
import Section from "../common/Section";
import GlowCard from "../common/GlowCard";

export default function QuoteSection({ quotes }) {
  return (
    <Section id="quotes" title="Lời mời" subtitle="Một chút ấm áp mùa Noel">
      <div className="row g-4">
        {quotes.map((q, i) => (
          <div className="col-12 col-lg-4" key={i}>
            <GlowCard className="h-100">
              <div className="text-xl font-bold">“</div>
              <div className="opacity-90 mt-2" style={{ fontSize: 18 }}>
                {q}
              </div>
              <div className="text-end mt-3 opacity-75">🎄 2025</div>
            </GlowCard>
          </div>
        ))}
      </div>
    </Section>
  );
}
