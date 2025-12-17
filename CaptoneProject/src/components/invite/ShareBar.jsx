import React from "react";
import { Button } from "react-bootstrap";
import { Copy, Share2 } from "lucide-react";

export default function ShareBar({ onToast }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      onToast?.("Đã copy link thiệp mời ✅");
    } catch {
      onToast?.("Không copy được (trình duyệt chặn). Bạn copy thủ công giúp mình nhé.");
    }
  };

  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Thiệp mời bảo vệ đồ án",
          text: "Mời bạn tham dự buổi bảo vệ đồ án của mình 🎄",
          url: window.location.href,
        });
      } else {
        await copy();
      }
    } catch {}
  };

  return (
    <div className="glass rounded-4 p-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
      <div className="opacity-80">
        Chia sẻ thiệp mời cho bạn bè / người thân để cùng đến chung vui 🎁
      </div>
      <div className="d-flex gap-2">
        <Button variant="outline-light" className="rounded-pill" onClick={copy}>
          <span className="d-inline-flex align-items-center gap-2">
            <Copy size={16} /> Copy link
          </span>
        </Button>
        <Button variant="light" className="rounded-pill" onClick={share}>
          <span className="d-inline-flex align-items-center gap-2">
            <Share2 size={16} /> Share
          </span>
        </Button>
      </div>
    </div>
  );
}
