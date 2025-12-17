import React, { useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import { saveRSVP } from "../../services/storageService";

export default function RSVPModal({ show, onHide, event, onSaved }) {
  const [form, setForm] = useState({ name: "", phone: "", note: "", coming: "yes" });

  const onChange = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    saveRSVP({
      ...form,
      createdAt: new Date().toISOString(),
      eventTitle: event.title,
    });
    onSaved?.();
    onHide?.();
    setForm({ name: "", phone: "", note: "", coming: "yes" });
  };

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      contentClassName="glass text-white border-0"
    >
      <Modal.Header closeButton closeVariant="white" className="border-0">
        <Modal.Title>RSVP • Xác nhận tham dự</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form onSubmit={submit}>
          <Form.Group className="mb-3">
            <Form.Label>Họ tên</Form.Label>
            <Form.Control
              value={form.name}
              onChange={onChange("name")}
              placeholder="Ví dụ: Nguyễn Văn A"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Số điện thoại (tuỳ chọn)</Form.Label>
            <Form.Control
              value={form.phone}
              onChange={onChange("phone")}
              placeholder="Để mình liên hệ khi cần"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Bạn sẽ tham dự chứ?</Form.Label>
            <Form.Select value={form.coming} onChange={onChange("coming")}>
              <option value="yes">Có, mình sẽ đến 🎄</option>
              <option value="maybe">Chưa chắc (sẽ báo lại)</option>
              <option value="no">Không tham dự được 😢</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Lời nhắn</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={form.note}
              onChange={onChange("note")}
              placeholder="Gửi vài lời chúc / nhắn nhủ..."
            />
          </Form.Group>

          <div className="d-flex gap-2 justify-content-end">
            <Button variant="outline-light" className="rounded-pill" onClick={onHide}>
              Đóng
            </Button>
            <Button variant="light" className="rounded-pill" type="submit">
              Gửi RSVP
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
