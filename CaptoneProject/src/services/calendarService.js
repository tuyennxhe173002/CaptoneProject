import { DateTime } from "luxon";

function toICSDate(dt) {
  // ICS dùng UTC: YYYYMMDDTHHMMSSZ
  return dt.toUTC().toFormat("yyyyLLdd'T'HHmmss'Z'");
}

export function downloadICS(event) {
  const dt = DateTime.fromObject(
    {
      year: event.dateTime.year,
      month: event.dateTime.month,
      day: event.dateTime.day,
      hour: event.dateTime.hour,
      minute: event.dateTime.minute,
      second: 0,
    },
    { zone: event.dateTime.zone }
  );

  const start = toICSDate(dt);
  const end = toICSDate(dt.plus({ minutes: 60 })); // mặc định 60 phút

  const uid = `hrvina-invite-${Date.now()}@local`;
  const title = `${event.title} • ${event.projectName}`;
  const location = `${event.location.name} - ${event.location.address}`;
  const desc = `Mời tham dự buổi bảo vệ đồ án.\nHost: ${event.hostName}\nProject: ${event.projectName}`;

  const ics = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//HRVina Invite//VI
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
UID:${uid}
DTSTAMP:${toICSDate(DateTime.now())}
DTSTART:${start}
DTEND:${end}
SUMMARY:${title}
LOCATION:${location}
DESCRIPTION:${desc}
END:VEVENT
END:VCALENDAR`;

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "thu-moi-bao-ve-do-an.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();

  URL.revokeObjectURL(url);
}

export function buildGoogleCalendarUrl(event) {
  const dt = DateTime.fromObject(
    {
      year: event.dateTime.year,
      month: event.dateTime.month,
      day: event.dateTime.day,
      hour: event.dateTime.hour,
      minute: event.dateTime.minute,
      second: 0,
    },
    { zone: event.dateTime.zone }
  );

  const start = dt.toUTC().toFormat("yyyyLLdd'T'HHmmss'Z'");
  const end = dt.plus({ minutes: 60 }).toUTC().toFormat("yyyyLLdd'T'HHmmss'Z'");

  const text = encodeURIComponent(`${event.title} • ${event.projectName}`);
  const details = encodeURIComponent(
    `Host: ${event.hostName}\nProject: ${event.projectName}\n\n${event.note}`
  );
  const location = encodeURIComponent(`${event.location.name} - ${event.location.address}`);

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${start}/${end}&details=${details}&location=${location}`;
}
