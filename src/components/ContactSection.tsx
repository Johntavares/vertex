import React, { useState } from 'react';
import { MessageCircle, Mail, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import './ContactSection.css';

export const ContactSection: React.FC = () => {
  const [notice, setNotice] = useState<string | null>(null);

  const { whatsappUrl, email, socials } = siteConfig.contact;
  const hasWhatsapp = Boolean(whatsappUrl && whatsappUrl.trim().length > 0);
  const hasEmail = Boolean(email && email.trim().length > 0);
  const configuredSocials = socials.filter((s) => s.url && s.url.trim().length > 0);

  const handleUnconfiguredClick = (channel: string) => {
    setNotice(
      `Canal ${channel} pronto para ativação — configure o link oficial em src/config/siteConfig.ts.`
    );
  };

  return (
    <section id="contato" className="contact-section">
      <div className="container">
        <div className="contact-panel reveal">
          <div className="contact-glow" aria-hidden="true" />

          <div className="contact-copy">
            <span className="eyebrow">Contato</span>
            <h2 className="section-title contact-title">
              Tem uma ideia? Vamos desenvolver juntos.
            </h2>
            <p className="section-lead contact-description">
              Seja para desenvolver uma solução, estabelecer uma parceria ou conhecer nossas
              tecnologias, estamos prontos para conversar.
            </p>
          </div>

          <div className="contact-channels">
            {/* WhatsApp CTA */}
            {hasWhatsapp ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary contact-btn"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Conversar pelo WhatsApp
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                className="btn btn-primary contact-btn"
                onClick={() => handleUnconfiguredClick('WhatsApp')}
              >
                <MessageCircle size={18} aria-hidden="true" />
                Conversar pelo WhatsApp
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            )}

            {/* Configurable Institutional Email */}
            {hasEmail ? (
              <a href={`mailto:${email}`} className="btn btn-secondary contact-btn">
                <Mail size={17} aria-hidden="true" />
                {email}
              </a>
            ) : (
              <button
                type="button"
                className="btn btn-secondary contact-btn"
                onClick={() => handleUnconfiguredClick('E-mail institucional')}
              >
                <Mail size={17} aria-hidden="true" />
                E-mail institucional
              </button>
            )}

            {/* Configurable Social Links */}
            {configuredSocials.length > 0 && (
              <div className="contact-socials" aria-label="Redes sociais da Vertex">
                {configuredSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link"
                  >
                    {social.label}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}

            {notice && (
              <p className="contact-notice" role="status">
                {notice}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
