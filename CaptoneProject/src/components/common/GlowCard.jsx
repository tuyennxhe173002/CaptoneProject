import React from "react";

export default function GlowCard({ className = "", children }) {
  return (
    <div className={`glass rounded-4 p-4 shadow ${className}`} style={{ boxShadow: "0 0 30px rgba(225,29,72,.12)" }}>
      {children}
    </div>
  );
}
