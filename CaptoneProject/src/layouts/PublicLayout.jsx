import React from "react";
import { Outlet } from "react-router-dom";
import Snowfall from "../components/effects/Snowfall";
import MusicFloatingControl from "../components/music/MusicFloatingControl";
import WelcomeModal from "../components/common/WelcomeModal";

export default function PublicLayout() {
  return (
    <div className="min-h-screen relative">
      {/* Effects nền */}
      <div className="lights" />
      <Snowfall />

      {/* Nội dung page */}
      <div className="relative z-10">
        <Outlet />

        <div className="mt-5 soft-divider" />
        <footer className="py-4 text-center opacity-75">
          <div className="text-sm">
            © 2025 • Thiệp mời bảo vệ đồ án • Made with ❤️ & 🎄
          </div>
        </footer>
      </div>

      {/* ✅ ICON NHẠC – LUÔN HIỆN */}
      <MusicFloatingControl />

      {/* 🎉 MODAL CHÀO MỪNG – CHỈ HIỆN LẦN ĐẦU */}
      <WelcomeModal />
    </div>
  );
}
