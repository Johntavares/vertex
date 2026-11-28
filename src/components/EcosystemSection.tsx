import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig, type EcosystemProduct } from '../config/siteConfig';
import './EcosystemSection.css';

/**
 * Unique visual identity mark for each product in the Vertex Ecosystem.
 * Each product retains its own distinct geometry and purpose while belonging to Vertex.
 */
const ProductMark: React.FC<{ product: EcosystemProduct }> = ({ product }) => {
  const { id, accentColor, accentSecondary } = product;

  switch (id) {
    case 'trampou':
      // Interlocking connection nodes — Marketplace connecting clients & professionals
      return (
        <svg viewBox="0 0 44 44" fill="none" className="eco-mark-svg" aria-hidden="true">
          <rect width="44" height="44" rx="12" fill="rgba(56,189,248,0.1)" stroke={accentColor} strokeOpacity="0.35" />
          <circle cx="15" cy="22" r="5.5" stroke={accentColor} strokeWidth="2.2" />
          <circle cx="29" cy="22" r="5.5" stroke="#FFFFFF" strokeWidth="2.2" strokeOpacity="0.85" />
          <line x1="20.5" y1="22" x2="23.5" y2="22" stroke={accentSecondary} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'totumpdv':
      // Modular retail grid / precision POS blocks
      return (
        <svg viewBox="0 0 44 44" fill="none" className="eco-mark-svg" aria-hidden="true">
          <rect width="44" height="44" rx="12" fill="rgba(59,130,246,0.12)" stroke={accentColor} strokeOpacity="0.35" />
          <rect x="11" y="11" width="9" height="9" rx="2.5" fill={accentColor} />
          <rect x="24" y="11" width="9" height="9" rx="2.5" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2" />
          <rect x="11" y="24" width="9" height="9" rx="2.5" stroke={accentColor} strokeOpacity="0.7" strokeWidth="2" />
          <rect x="24" y="24" width="9" height="9" rx="2.5" fill={accentSecondary} />
        </svg>
      );

    case 'revisa-ai':
      // Precision diagnostic spark + automotive gauge arc
      return (
        <svg viewBox="0 0 44 44" fill="none" className="eco-mark-svg" aria-hidden="true">
          <rect width="44" height="44" rx="12" fill="rgba(168,85,247,0.12)" stroke={accentColor} strokeOpacity="0.38" />
          <path
            d="M12 27 A11 11 0 1 1 32 27"
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M22 22 L28.5 16.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="22" cy="22" r="2.6" fill={accentColor} />
          <circle cx="29" cy="29" r="2" fill={accentSecondary} />
        </svg>
      );

    case 'meshmonitor':
      // Distributed mesh topology nodes & live telemetry links
      return (
        <svg viewBox="0 0 44 44" fill="none" className="eco-mark-svg" aria-hidden="true">
          <rect width="44" height="44" rx="12" fill="rgba(45,212,191,0.1)" stroke={accentColor} strokeOpacity="0.35" />
          <path
            d="M22 11 L32 20 L27 32 L17 32 L12 20 Z"
            stroke={accentColor}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="22" y1="11" x2="22" y2="23" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.5" />
          <line x1="12" y1="20" x2="22" y2="23" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.5" />
          <line x1="32" y1="20" x2="22" y2="23" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.5" />
          <circle cx="22" cy="23" r="3" fill={accentColor} />
          <circle cx="22" cy="11" r="2.2" fill="#FFFFFF" />
          <circle cx="12" cy="20" r="2.2" fill={accentColor} />
          <circle cx="32" cy="20" r="2.2" fill={accentColor} />
        </svg>
      );

    case 'informestre':
      // Layered knowledge / ascending digital chevrons
      return (
        <svg viewBox="0 0 44 44" fill="none" className="eco-mark-svg" aria-hidden="true">
          <rect width="44" height="44" rx="12" fill="rgba(129,140,248,0.12)" stroke={accentColor} strokeOpacity="0.35" />
          <path
            d="M12 18 L22 12 L32 18 L22 24 Z"
            stroke={accentColor}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M14 24.5 L22 29.5 L30 24.5"
            stroke="#FFFFFF"
            strokeOpacity="0.85"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 30 L22 33 L27 30"
            stroke={accentSecondary}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const EcosystemSection: React.FC = () => {
  return (
    <section id="ecossistema" className="ecosystem-section">
      <div className="ecosystem-ambient" aria-hidden="true" />

      <div className="container">
        <div className="ecosystem-header reveal">
          <div>
            <span className="eyebrow">Nosso Ecossistema</span>
            <h2 className="section-title ecosystem-title">
              Um ecossistema de soluções. Uma visão de futuro.
            </h2>
          </div>
          <p className="section-lead ecosystem-subtitle">
            Produtos próprios concebidos, desenvolvidos e evoluídos pela Vertex — cada um
            com identidade própria e propósito claro, conectados pela mesma base de engenharia.
          </p>
        </div>

        <div className="ecosystem-grid">
          {siteConfig.ecosystem.map((product, index) => {
            const hasUrl = Boolean(product.url && product.url.trim().length > 0);
            const isFeatured = index < 2;

            return (
              <article
                key={product.id}
                className={`eco-card ${isFeatured ? 'eco-card--featured' : ''} reveal reveal-delay-${Math.min(index + 1, 4)}`}
                style={
                  {
                    '--product-accent': product.accentColor,
                    '--product-accent-2': product.accentSecondary,
                  } as React.CSSProperties
                }
              >
                <div className="eco-card-glow" aria-hidden="true" />

                <div className="eco-card-top">
                  <ProductMark product={product} />
                  <span className="eco-category">{product.category}</span>
                </div>

                <div className="eco-card-body">
                  <h3 className="eco-name">{product.name}</h3>
                  <p className="eco-description">{product.description}</p>
                </div>

                <div className="eco-card-footer">
                  <span className="eco-origin">
                    <span className="eco-origin-dot" aria-hidden="true" />
                    Ecossistema Vertex
                  </span>

                  {hasUrl && (
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="eco-link"
                    >
                      Conhecer projeto
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
