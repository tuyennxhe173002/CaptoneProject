import React from "react";
import { Container } from "react-bootstrap";

export default function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="relative z-10 py-5">
      <Container className="py-4">
        <div className="mb-4">
          {title && <div className="section-title text-sm opacity-75">{title}</div>}
          {subtitle && <h2 className="mt-2 text-3xl md:text-4xl font-extrabold">{subtitle}</h2>}
          <div className="mt-3 soft-divider" />
        </div>
        {children}
      </Container>
    </section>
  );
}
