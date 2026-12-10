"use client";

import { type FormEvent } from "react";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { bind } from "../lib/bind";
import { buildServiceWhatsAppUrl, sortedItems, type SectionComponentProps } from "../lib/helpers";
import "./contact.css";

export function Contact({ block }: SectionComponentProps) {
  const phone = bind(block, "extra.whatsapp_number");
  const location = bind(block, "extra.location_label");
  const whatsapp = buildServiceWhatsAppUrl(phone, "Servis atau modifikasi motor");
  const number = whatsapp ? new URL(whatsapp).pathname.slice(1) : "";
  const formatted = number.startsWith("62")
    ? number.replace(/^62/, "0").replace(/^(\d{4})(\d{4})(\d{3,4})$/, "$1 $2 $3")
    : number ? `+${number}` : "";
  const services = sortedItems(block.items);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const service = String(form.get("service") ?? "").trim();
    const name = String(form.get("name") ?? "").trim();
    const motor = String(form.get("motor") ?? "").trim();
    const detail = String(form.get("detail") ?? "").trim();
    const message = [
      service,
      "",
      `Nama: ${name}`,
      `Tipe motor: ${motor}`,
      ...(detail ? [`Kebutuhan atau keluhan: ${detail}`] : []),
    ].join("\n");

    const href = buildServiceWhatsAppUrl(phone, message);
    if (href) window.location.assign(href);
  }

  return (
    <section id="kontak" className="rjb-contact" aria-labelledby="rjb-contact-title">
      <div className="forge-container rjb-contact-grid">
        <div className="rjb-contact-intro" data-reveal>
          <h2 id="rjb-contact-title">{block.title}</h2>
          <p className="rjb-contact-description">{block.description}</p>

          {(whatsapp || location) && (
            <dl className="rjb-contact-info">
              {whatsapp && (
                <div>
                  <dt><MessageCircle size={16} aria-hidden="true" /> WhatsApp</dt>
                  <dd><a href={whatsapp} aria-label={`Hubungi Garasi RJB di ${formatted} via WhatsApp`}>{formatted}</a></dd>
                </div>
              )}
              {location && (
                <div>
                  <dt><MapPin size={16} aria-hidden="true" /> Lokasi</dt>
                  <dd>{location}</dd>
                </div>
              )}
            </dl>
          )}

        </div>

        {whatsapp && (
          <div className="rjb-contact-card" data-reveal>
            <h3 id="rjb-consultation-title">Mulai konsultasi</h3>
            <form method="post" onSubmit={handleSubmit} aria-labelledby="rjb-consultation-title">
              <div className="rjb-contact-field-row">
                <label>
                  Nama
                  <input name="name" placeholder="Nama kamu" autoComplete="name" maxLength={80} required pattern=".*\S.*" />
                </label>
                <label>
                  Tipe motor
                  <input name="motor" placeholder="Contoh: Yamaha RX-King" maxLength={80} required pattern=".*\S.*" />
                </label>
              </div>

              <label>
                Layanan
                <select name="service" defaultValue="" required>
                  <option value="" disabled>Pilih layanan</option>
                  {services.map((service) => (
                    <option key={service.order} value={service.title}>{service.title}</option>
                  ))}
                  <option value="Konsultasi umum">Belum yakin</option>
                </select>
              </label>

              <label>
                Kebutuhan atau keluhan <span>(opsional)</span>
                <textarea name="detail" placeholder="Contoh: Tarikan terasa berat saat mesin panas." rows={4} maxLength={1000} />
              </label>

              <button type="submit">
                Lanjut ke WhatsApp <ArrowUpRight size={18} aria-hidden="true" />
              </button>
              <p className="rjb-contact-form-note">Pesan bisa kamu cek dulu sebelum dikirim di WhatsApp.</p>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
