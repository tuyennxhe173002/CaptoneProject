import React, { useState } from "react";
import Section from "../common/Section";
import { Modal } from "react-bootstrap";

export default function Gallery({ items }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(null);

  const onOpen = (it) => {
    setCurrent(it);
    setOpen(true);
  };

  return (
    <Section id="gallery" title="Hình ảnh" subtitle="Những mảnh ghép kỷ niệm">
      <div className="row g-4">
        {items.map((it, idx) => (
          <div className="col-12 col-md-6" key={idx}>
            <div
              className="glass rounded-4 overflow-hidden shadow"
              style={{ cursor: "pointer" }}
              onClick={() => onOpen(it)}
            >
              <div
                style={{
                  height: 260,
                  backgroundImage: `url(${it.url})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="p-4">
                <div className="text-2xl font-extrabold">{it.title}</div>
                <div className="opacity-80 mt-2">{it.desc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        show={open}
        onHide={() => setOpen(false)}
        centered
        size="lg"
        contentClassName="glass text-white border-0"
      >
        <Modal.Header closeButton closeVariant="white" className="border-0">
          <Modal.Title>{current?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="pt-0">
          {current && (
            <>
              <div
                className="rounded-4 overflow-hidden"
                style={{
                  height: 420,
                  backgroundImage: `url(${current.url})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="opacity-80 mt-3">{current.desc}</div>
            </>
          )}
        </Modal.Body>
      </Modal>
    </Section>
  );
}
