import React, { useMemo, useState } from "react";
import { Container, Toast, ToastContainer } from "react-bootstrap";
import Hero from "../../components/invite/Hero";
import EventDetails from "../../components/invite/EventDetails";
import AgendaTimeline from "../../components/invite/AgendaTimeline";
import QuoteSection from "../../components/invite/QuoteSection";
import Gallery from "../../components/gallery/Gallery";
import LocationMap from "../../components/invite/LocationMap";
import RSVPModal from "../../components/invite/RSVPModal";
import ShareBar from "../../components/invite/ShareBar";
import { EVENT, AGENDA, QUOTES, GALLERY } from "./homeData";

export default function HomePage() {
  const [showRsvp, setShowRsvp] = useState(false);
  const [toast, setToast] = useState({ show: false, msg: "" });

  const onToast = (msg) => setToast({ show: true, msg });

  const sections = useMemo(
    () => [
      { id: "hero", label: "Thiệp mời" },
      { id: "details", label: "Thông tin" },
      { id: "agenda", label: "Lịch trình" },
      { id: "gallery", label: "Hình ảnh" },
      { id: "location", label: "Địa điểm" },
      { id: "rsvp", label: "RSVP" },
    ],
    []
  );

  return (
    <>
      <Hero event={EVENT} sections={sections} onOpenRsvp={() => setShowRsvp(true)} />

      <Container className="relative z-10">
        <ShareBar onToast={onToast} />
      </Container>

      <EventDetails event={EVENT} onOpenRsvp={() => setShowRsvp(true)} />
      <AgendaTimeline agenda={AGENDA} />
      <QuoteSection quotes={QUOTES} />
      <Gallery items={GALLERY} />
      <LocationMap event={EVENT} />
      
      <div id="rsvp" className="relative z-10 py-5">
        <Container className="py-3">
          <div className="glass rounded-4 p-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div>
              <div className="section-title text-sm opacity-75">RSVP</div>
              <div className="text-2xl font-extrabold mt-1">Xác nhận tham dự</div>
              <div className="opacity-75 mt-1">
                Bạn để lại tên + lời nhắn để mình chuẩn bị chu đáo hơn nhé 🎁
              </div>
            </div>
            <button
              className="btn btn-light btn-lg rounded-pill"
              onClick={() => setShowRsvp(true)}
            >
              Mở form RSVP
            </button>
          </div>
        </Container>
      </div>

      <RSVPModal
        show={showRsvp}
        onHide={() => setShowRsvp(false)}
        event={EVENT}
        onSaved={() => onToast("Đã lưu RSVP! Cảm ơn bạn rất nhiều 🎄")}
      />

      <ToastContainer position="bottom-center" className="p-3" style={{ zIndex: 9999 }}>
        <Toast
          bg="light"
          onClose={() => setToast({ show: false, msg: "" })}
          show={toast.show}
          delay={2500}
          autohide
        >
          <Toast.Body>{toast.msg}</Toast.Body>
        </Toast>
      </ToastContainer>
    </>
  );
}
