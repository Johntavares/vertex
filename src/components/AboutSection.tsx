import React from 'react';
import './AboutSection.css';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="about-section">
      <div className="container about-grid">
        <div className="about-copy reveal">
          <span className="eyebrow">Sobre a Vertex</span>
          <h2 className="section-title about-title">
            Mais do que tecnologia. Soluções que geram transformação.
          </h2>

          <div className="about-paragraphs">
            <p>
              A Vertex nasceu com o propósito de transformar ideias em soluções tecnológicas
              capazes de gerar resultados reais.
            </p>
            <p>
              Atuamos no desenvolvimento de softwares, plataformas digitais, automação e
              tecnologias inteligentes, criando ferramentas que simplificam operações, conectam
              pessoas e ajudam empresas a evoluir.
            </p>
            <p>
              Acreditamos que a tecnologia deve ser prática, acessível e capaz de resolver
              problemas reais.
            </p>
          </div>

          <div className="about-pillars">
            <div className="about-pillar">
              <span className="about-pillar-line" aria-hidden="true" />
              <span className="about-pillar-label">Engenharia sob medida</span>
            </div>
            <div className="about-pillar">
              <span className="about-pillar-line" aria-hidden="true" />
              <span className="about-pillar-label">Ecossistema proprietário</span>
            </div>
            <div className="about-pillar">
              <span className="about-pillar-line" aria-hidden="true" />
              <span className="about-pillar-label">Visão de longo prazo</span>
            </div>
          </div>
        </div>

        {/* Architectural geometric graphic composition */}
        <div className="about-visual reveal reveal-delay-2" aria-hidden="true">
          <div className="about-graphic-frame">
            <svg viewBox="0 0 480 480" fill="none" className="about-svg">
              <defs>
                <linearGradient id="about-grad-1" x1="60" y1="60" x2="420" y2="420" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="50%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
                <radialGradient id="about-core-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.34" />
                  <stop offset="60%" stopColor="#7C3AED" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#08072F" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft ambient radial core */}
              <circle cx="240" cy="240" r="200" fill="url(#about-core-glow)" />

              {/* Concentric orbital circles */}
              <circle cx="240" cy="240" r="196" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <circle
                cx="240"
                cy="240"
                r="148"
                stroke="rgba(56,189,248,0.22)"
                strokeWidth="1"
                strokeDasharray="5 8"
                className="about-ring-spin"
              />
              <circle cx="240" cy="240" r="98" stroke="rgba(124,58,237,0.32)" strokeWidth="1.2" />

              {/* Geometric Vertex architecture */}
              <polygon
                points="240,76 382,158 382,322 240,404 98,322 98,158"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="1"
                fill="rgba(16,15,68,0.35)"
              />

              {/* Connected structural V lines */}
              <path
                d="M148 158 L240 330 L332 158"
                stroke="url(#about-grad-1)"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M186 158 L240 262 L294 158"
                stroke="#FFFFFF"
                strokeOpacity="0.6"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Connecting telemetry lines */}
              <line x1="98" y1="158" x2="148" y2="158" stroke="rgba(56,189,248,0.35)" strokeWidth="1" />
              <line x1="332" y1="158" x2="382" y2="158" stroke="rgba(124,58,237,0.35)" strokeWidth="1" />
              <line x1="240" y1="76" x2="240" y2="158" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
              <line x1="240" y1="330" x2="240" y2="404" stroke="rgba(59,130,246,0.4)" strokeWidth="1" />

              {/* Illuminated vertices */}
              <circle cx="148" cy="158" r="5.5" fill="#38BDF8" />
              <circle cx="332" cy="158" r="5.5" fill="#A855F7" />
              <circle cx="240" cy="330" r="6.5" fill="#FFFFFF" />
              <circle cx="240" cy="76" r="3.5" fill="#38BDF8" fillOpacity="0.7" />
              <circle cx="382" cy="322" r="3.5" fill="#7C3AED" fillOpacity="0.7" />
              <circle cx="98" cy="322" r="3.5" fill="#3B82F6" fillOpacity="0.7" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
