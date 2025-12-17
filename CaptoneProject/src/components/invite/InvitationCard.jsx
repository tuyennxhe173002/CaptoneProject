import React from "react";
import { Button } from "react-bootstrap";
import { CalendarPlus, MapPin, Sparkles } from "lucide-react";
import { buildGoogleCalendarUrl, downloadICS } from "../../services/calendarService";
import GlowCard from "../common/GlowCard";

export default function InvitationCard({ event, onOpenRsvp }) {
  const gcalUrl = buildGoogleCalendarUrl(event);

  return (
    <GlowCard className="h-100">
      <div className="d-flex align-items-start justify-content-between gap-3 flex-wrap">
        <div>
          <div className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill"
               style={{ background: "rgba(225,29,72,.2)", border: "1px solid rgba(225,29,72,.35)" }}>
            <Sparkles size={18} />
            <b>Thư mời chính thức</b>
          </div>

          <h2 className="mt-3 text-3xl font-extrabold">
            Kính mời bạn tham dự buổi bảo vệ đồ án
          </h2>

          <div className="opacity-85 mt-2">
            Người thực hiện: <b>{event.hostName}</b> <br />
            Đề tài: <b>{event.projectName}</b>
          </div>

          <div className="mt-3 glass rounded-4 p-3">
            <div className="d-flex align-items-center gap-2">
              <CalendarPlus size={18} />
              <div>
                <div className="opacity-75 text-sm">Thời gian</div>
                <div className="font-bold">
                  11:15 • Chủ nhật • 21/12/2025
                </div>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2 mt-3">
              <MapPin size={18} />
              <div>
                <div className="opacity-75 text-sm">Địa điểm</div>
                <div className="font-bold">{event.location.name}</div>
                <div className="opacity-75">{event.location.address}</div>
              </div>
            </div>

            <div className="opacity-75 mt-3">
              Dress code: <b>Lịch sự</b> <br />
              Note: {event.note}
            </div>
          </div>
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2 mt-4">
        <Button variant="light" className="rounded-pill" onClick={onOpenRsvp}>
          RSVP / Gửi lời nhắn
        </Button>

        <Button
          variant="outline-light"
          className="rounded-pill"
          href={gcalUrl}
          target="_blank"
          rel="noreferrer"
        >
          Thêm vào Google Calendar
        </Button>

        <Button
          variant="outline-light"
          className="rounded-pill"
          onClick={() => downloadICS(event)}
        >
          Tải file .ics
        </Button>
      </div>

      <div className="mt-4 soft-divider" />

      <div className="mt-3 opacity-85">
        <b>Lời mời:</b> <br />
        Mình rất mong được đón bạn đến tham dự và cùng chứng kiến khoảnh khắc quan trọng này.
        Sự hiện diện của bạn sẽ là món quà tuyệt vời nhất trong mùa Giáng Sinh 2025 🎄✨
      </div>
    </GlowCard>
  );
}
