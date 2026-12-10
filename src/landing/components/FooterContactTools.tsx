"use client";

import { useState } from "react";

export function FooterContactTools({ phone }: { phone: string }) {
  const [status, setStatus] = useState("");

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(phone);
      setStatus("Nomor WhatsApp disalin.");
    } catch {
      setStatus("Pilih dan salin nomor secara manual.");
    }
  }

  return (
    <div className="footer-tools">
      <button className="footer-link" type="button" onClick={copyNumber} aria-label={`Salin nomor WhatsApp ${phone}`}>{phone}</button>
      <p className="footer-copy-status" role="status">{status}</p>
    </div>
  );
}
