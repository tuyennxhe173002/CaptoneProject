import React, { useEffect, useState } from "react";
import { Modal, Button } from "react-bootstrap";
import { Music, Sparkles } from "lucide-react";
import { useMusic } from "../../context/MusicContext";

export default function WelcomeModal() {
  const [show, setShow] = useState(false);
  const music = useMusic();

  useEffect(() => {
    // FORCE HIỆN MODAL ĐỂ TEST (xóa dòng này sau khi test xong)
    localStorage.removeItem("hasVisitedInvitation");
    
    // Kiểm tra xem người dùng đã xem chưa
    const hasVisited = localStorage.getItem("hasVisitedInvitation");
    console.log("WelcomeModal - hasVisited:", hasVisited);
    console.log("Music context:", music);
    
    if (!hasVisited) {
      console.log("Hiển thị modal chào mừng");
      setShow(true);
    }
  }, [music]);

  const handleEnter = async () => {
    try {
      // Bật nhạc TRƯỚC (vì đã có user interaction)
      if (music?.toggle && !music.playing) {
        await music.toggle();
      }
      
      // Đánh dấu đã visit
      localStorage.setItem("hasVisitedInvitation", "true");
      
      // Đóng modal sau một chút để nhạc kịp bật
      setTimeout(() => setShow(false), 300);
    } catch (err) {
      console.error("Lỗi khi bật nhạc:", err);
      setShow(false);
    }
  };

  return (
    <Modal
      show={show}
      onHide={() => {}}
      backdrop="static"
      keyboard={false}
      centered
      contentClassName="border-0 shadow-lg"
    >
      <Modal.Body className="text-center p-5">
       

        <h3 className="mb-3" style={{ color: "#dc2626", fontWeight: 700 }}>
          Chào mừng bạn đến với thiệp mời của mình ^_^ 🎄
        </h3>

        <p className="text-muted mb-4">
          Nhấn nút bên dưới để xem thiệp và thưởng thức nhạc nền Giáng Sinh
        </p>

        <Button
          onClick={handleEnter}
          size="lg"
          className="border-0 px-5 py-3 rounded-pill"
          style={{
            background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
            color: "white",
            fontWeight: 600,
            boxShadow: "0 4px 15px rgba(22,163,74,0.4)",
          }}
        >
          <span className="d-flex align-items-center gap-2">
            <Music size={20} />
            Vào xem thiệp
          </span>
        </Button>

        <div className="mt-4 text-muted" style={{ fontSize: 12 }}>
          <Music size={14} className="d-inline me-1" />
          Nhạc sẽ tự động phát khi bạn vào
        </div>
      </Modal.Body>
    </Modal>
  );
}
