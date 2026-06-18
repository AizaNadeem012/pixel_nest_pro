"use client";
import { useState } from "react";
import Modal from "./Modal";
import ContactForm from "./ContactForm";

export default function ContactModal({ open, onClose }) {
  const [sent, setSent] = useState(false);

  return (
    <Modal open={open} onClose={onClose} title={sent ? "Message sent" : "Start Your Project"}>
      <ContactForm
        onSuccess={() => {
          setSent(true);
          setTimeout(() => {
            setSent(false);
            onClose();
          }, 1200);
        }}
      />
    </Modal>
  );
}
