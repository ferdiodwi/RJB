"use client";

import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Jakarta",
});

export function FooterContactTools({ phone }: { phone: string }) {
  const [time, setTime] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const update = () => setTime(clock.format(new Date()).replace(".", ":"));
    update();
    const timer = window.setInterval(update, 15000);
    return () => window.clearInterval(timer);
  }, []);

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
      {time && <time className="footer-clock" dateTime={time}>{time} WIB</time>}
    </div>
  );
}
