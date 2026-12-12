"use client";

import type { FormEvent } from "react";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import {
  consultationHeading, consultationTopicKey, contactFields, contactHeading,
  formatWhatsAppNumber, postMethod, serviceTitle, whatsappKey,
} from "../lib/attributes";
import { bind, hasLocation, readPath } from "../lib/bind";
import { contactMessage } from "../lib/contact-message";
import { buildServiceWhatsAppUrl, sortedItems, type SectionComponentProps } from "../lib/helpers";
import "./contact.css";

export function Contact({ block }: SectionComponentProps) {
  const phone = readPath(block, whatsappKey);
  const topic = readPath(block, consultationTopicKey);
  const whatsapp = buildServiceWhatsAppUrl(phone, topic);
  const formatted = formatWhatsAppNumber(whatsapp);
  const services = sortedItems(block.items);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = contactMessage(new FormData(event.currentTarget), block);
    const href = buildServiceWhatsAppUrl(phone, message);
    if (href) window.location.assign(href);
  }

  return (
    <section id="kontak" className="rjb-contact" aria-labelledby={contactHeading}>
      <div className="forge-container rjb-contact-grid">
        <div className="rjb-contact-intro" data-reveal>
          <h2 id={contactHeading}>{bind(block, "title")}</h2>
          <p className="rjb-contact-description">{bind(block, "description")}</p>
          {(whatsapp || hasLocation(block)) && (
            <dl className="rjb-contact-info">
              {whatsapp && (
                <div>
                  <dt><MessageCircle size={16} aria-hidden="true" /> <span>{bind(block, "extra.whatsapp_label")}</span></dt>
                  <dd><a href={whatsapp}>{formatted}</a></dd>
                </div>
              )}
              {hasLocation(block) && (
                <div>
                  <dt><MapPin size={16} aria-hidden="true" /> <span>{bind(block, "extra.location_title")}</span></dt>
                  <dd>{bind(block, "extra.location_label")}</dd>
                </div>
              )}
            </dl>
          )}
        </div>

        {whatsapp && (
          <div className="rjb-contact-card" data-reveal>
            <h3 id={consultationHeading}>{bind(block, "extra.form_title")}</h3>
            <form method={postMethod} onSubmit={handleSubmit} aria-labelledby={consultationHeading}>
              <div className="rjb-contact-field-row">
                <label>
                  <span>{bind(block, "extra.name_label")}</span>
                  <input {...contactFields.name} placeholder={bind(block, "extra.name_placeholder")} />
                </label>
                <label>
                  <span>{bind(block, "extra.motor_label")}</span>
                  <input {...contactFields.motor} placeholder={bind(block, "extra.motor_placeholder")} />
                </label>
              </div>

              <label>
                <span>{bind(block, "extra.service_label")}</span>
                <select name={contactFields.service} defaultValue="" required>
                  <option value="" disabled>{bind(block, "extra.service_placeholder")}</option>
                  {services.map((item) => (
                    <option key={item.order} value={serviceTitle(item)}>{bind(item, "title")}</option>
                  ))}
                  <option value={topic}>{bind(block, "extra.general_service_label")}</option>
                </select>
              </label>

              <label>
                <span className="rjb-contact-detail-label">{bind(block, "extra.detail_label")}</span>
                <span className="rjb-contact-optional">{bind(block, "extra.optional_label")}</span>
                <textarea name={contactFields.detail} placeholder={bind(block, "extra.detail_placeholder")} rows={4} maxLength={1000} />
              </label>

              <button type="submit">
                <span>{bind(block, "extra.submit_label")}</span> <ArrowUpRight size={18} aria-hidden="true" />
              </button>
              <p className="rjb-contact-form-note">{bind(block, "extra.form_note")}</p>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
