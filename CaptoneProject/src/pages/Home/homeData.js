import lamdoan from "../../assets/images/lamdoan.jpg";
import giangsinhfpt from "../../assets/images/giangsinhfpt.jpg";
import fpt from "../../assets/images/fpt.jpg";
import tutin from "../../assets/images/tutin.jpg";

export const EVENT = {
  hostName: "Nguyễn Xuân Tuyển, Ngô Long Vũ, Bùi Thị Minh Thanh, Lê Minh Hải",
  projectName: "HR Vina Portal",
  title: "Thư mời tham dự buổi bảo vệ đồ án tốt nghiệp",
  subtitle:
    "Giáng Sinh 2025 – Một lời mời ấm áp, trang trọng và thật nhiều niềm vui.",
  // ✅ 11:15 Chủ nhật 21/12/2025 (giờ Việt Nam)
  dateTime: {
    year: 2025,
    month: 12,
    day: 21,
    hour: 11,
    minute: 15,
    zone: "Asia/Ho_Chi_Minh",
  },
  location: {
    name: "Trường Đại học FPT",
    // Bạn có thể điền campus cụ thể: Hòa Lạc / Đà Nẵng / HCM...
    address: "FPT University – (Khu Công Nghệ Cao Hòa Lạc, km 29, Đại lộ, Thăng Long, Hà Nội, Việt Nam)",
  },
  dressCode: "Lịch sự / ưu tiên tông đỏ – trắng – xanh (Christmas vibes 🎄)",
  note: "Vui lòng đến sớm 10–15 phút để ổn định chỗ ngồi và check-in.",
};

export const AGENDA = [
  {
    time: "11:00",
    title: "Đón khách & ổn định",
    desc: "Check-in, chụp ảnh kỷ niệm.",
  },
  {
    time: "11:15",
    title: "Bắt đầu bảo vệ",
    desc: "Giới thiệu đề tài & mục tiêu.",
  },
  {
    time: "11:25",
    title: "Demo sản phẩm",
    desc: "Trình diễn chức năng & luồng nghiệp vụ.",
  },
  {
    time: "11:40",
    title: "Q&A Hội đồng",
    desc: "Trao đổi – phản biện – góp ý.",
  },
  { time: "12:00", title: "Kết thúc", desc: "Gửi lời cảm ơn & chụp ảnh." },
];

export const QUOTES = [
  "Sự hiện diện của bạn là món quà quý giá nhất trong mùa Giáng Sinh này.",
  "Một chặng đường – một cột mốc – và mình rất mong được chia sẻ khoảnh khắc ấy cùng bạn.",
  "Cảm ơn vì đã đồng hành, cổ vũ và tin tưởng – hẹn gặp bạn tại buổi bảo vệ nhé!",
];

// ✅ Gallery: dùng ảnh online cho “copy chạy ngay”.
// Bạn có thể thay bằng ảnh của bạn (public/images/...) rồi đổi url thành "/images/ten-anh.jpg"
export const GALLERY = [
  {
    title: "Hành trình đồ án",
    desc: "Những ngày chạy deadline – những đêm fix bug – và cả những lần vỡ oà.",
    url: lamdoan,
  },
  {
    title: "Không khí Giáng Sinh",
    desc: "Đèn, tuyết và những lời chúc bình an.",
    url: giangsinhfpt,
  },
  {
    title: "Khoảnh khắc FPT",
    desc: "Một nơi bắt đầu – và cũng là nơi trưởng thành.",
    url: fpt,
  },
  {
    title: "Ready to Shine",
    desc: "Tự tin – chỉn chu – và thật rực rỡ.",
    url: tutin,
  },
];
