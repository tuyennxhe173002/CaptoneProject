import { useEffect, useMemo, useState } from "react";
import { DateTime } from "luxon";

export default function useCountdown(target) {
  const targetDT = useMemo(() => {
    // target: {year, month, day, hour, minute, zone}
    return DateTime.fromObject(
      {
        year: target.year,
        month: target.month,
        day: target.day,
        hour: target.hour,
        minute: target.minute,
        second: 0,
      },
      { zone: target.zone }
    );
  }, [target]);

  const [now, setNow] = useState(() => DateTime.now().setZone(target.zone));

  useEffect(() => {
    const t = setInterval(() => {
      setNow(DateTime.now().setZone(target.zone));
    }, 1000);
    return () => clearInterval(t);
  }, [target.zone]);

  const diff = targetDT.diff(now, ["days", "hours", "minutes", "seconds"]).toObject();
  const isPast = targetDT <= now;

  const safe = (n) => Math.max(0, Math.floor(n ?? 0));
  return {
    isPast,
    targetDT,
    now,
    days: safe(diff.days),
    hours: safe(diff.hours),
    minutes: safe(diff.minutes),
    seconds: safe(diff.seconds),
  };
}
