import React from "react";
import Section from "../common/Section";
import GlowCard from "../common/GlowCard";

export default function EventDetails({ event, onOpenRsvp }) {
  return (
    <Section id="details" title="Thông tin" subtitle="Chi tiết buổi bảo vệ">
      <div className="row g-4">
        <div className="col-12 col-lg-4">
          <GlowCard>
            <div className="section-title text-sm opacity-75">Mục tiêu</div>
            <div className="mt-2 text-lg font-bold">Trình bày – Demo – Q&A</div>
            <div className="opacity-80 mt-2">
              Chia sẻ quá trình xây dựng, điểm nổi bật và định hướng phát triển tiếp theo của đồ án.
            </div>
          </GlowCard>
        </div>

        <div className="col-12 col-lg-4">
          <GlowCard>
            <div className="section-title text-sm opacity-75">Chuẩn bị</div>
            <div className="mt-2 text-lg font-bold">Đến sớm & ổn định</div>
            <div className="opacity-80 mt-2">
              {event.note}
            </div>
          </GlowCard>
        </div>

        <div className="col-12 col-lg-4">
          <GlowCard>
            <div className="section-title text-sm opacity-75">Bạn giúp mình</div>
            <div className="mt-2 text-lg font-bold">RSVP</div>
            <div className="opacity-80 mt-2">
              Xác nhận tham dự để mình sắp xếp chỗ ngồi và chuẩn bị chu đáo hơn.
            </div>
            <button className="btn btn-light rounded-pill mt-3" onClick={onOpenRsvp}>
              Mở RSVP
            </button>
          </GlowCard>
        </div>
      </div>
    </Section>
  );
}
