import React from "react";
import { Container } from "react-bootstrap";
import InvitationCard from "./InvitationCard";
import CountdownTimer from "../countdown/CountdownTimer";
import useScrollSpy from "../../hooks/useScrollSpy";

export default function Hero({ event, sections, onOpenRsvp }) {
  const ids = sections.map((s) => s.id);
  const active = useScrollSpy(ids);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <header id="hero" className="relative z-10 py-5">
      <Container className="py-4">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <div className="section-title text-sm opacity-75">Christmas 2025 Invitation</div>
            <h1 className="mt-2 text-4xl md:text-5xl font-extrabold">
              {event.title}
            </h1>
            <div className="opacity-80 mt-2">{event.subtitle}</div>
          </div>

          <div className="glass rounded-pill p-2 d-flex gap-2 flex-wrap">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`btn btn-sm rounded-pill ${
                  active === s.id ? "btn-light" : "btn-outline-light"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="row g-4 mt-2 align-items-stretch">
          <div className="col-12 col-lg-7">
            <InvitationCard event={event} onOpenRsvp={onOpenRsvp} />
          </div>
          <div className="col-12 col-lg-5">
            <CountdownTimer target={event.dateTime} />
            <div className="position-relative mt-3 glass rounded-4 p-4 overflow-hidden">
              <div className="section-title text-sm opacity-75">Gợi ý nhanh</div>
              <div className="mt-2">
                ✨ Hãy bật nhạc nền để “đúng vibe” Giáng Sinh nhé. <br />
                🎁 Đến sớm 10–15 phút để mình được chào bạn thật trọn vẹn!
              </div>

              {/* sparkle dots */}
              <span className="sparkle-dot" style={{ left: 20, top: 18 }} />
              <span className="sparkle-dot" style={{ left: 120, top: 42, animationDelay: ".35s" }} />
              <span className="sparkle-dot" style={{ left: 260, top: 24, animationDelay: ".7s" }} />
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}
