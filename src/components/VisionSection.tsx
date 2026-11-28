import React from 'react';
import './VisionSection.css';

export const VisionSection: React.FC = () => {
  return (
    <section className="vision-section" aria-labelledby="vision-heading">
      {/* Geometric luminous backdrop */}
      <div className="vision-bg" aria-hidden="true">
        <svg
          className="vision-svg"
          viewBox="0 0 1440 520"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="vision-beam" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="720" cy="260" r="240" stroke="url(#vision-beam)" strokeWidth="1" />
          <circle
            cx="720"
            cy="260"
            r="380"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <line x1="0" y1="260" x2="1440" y2="260" stroke="rgba(255,255,255,0.05)" />
          <path
            d="M140 440 L720 90 L1300 440"
            stroke="url(#vision-beam)"
            strokeWidth="1.2"
            opacity="0.65"
          />
          <circle cx="720" cy="90" r="4" fill="#38BDF8" />
          <circle cx="480" cy="260" r="2.5" fill="#A855F7" />
          <circle cx="960" cy="260" r="2.5" fill="#38BDF8" />
        </svg>
      </div>

      <div className="container vision-content reveal">
        <span className="eyebrow vision-eyebrow">Nossa Visão</span>
        <h2 id="vision-heading" className="vision-title">
          O futuro não acontece por acaso.{' '}
          <span className="vision-title-accent">Ele é desenvolvido.</span>
        </h2>
        <p className="vision-text">
          Estamos construindo soluções que unem tecnologia, criatividade e inovação para
          resolver desafios reais e criar novas possibilidades.
        </p>
      </div>
    </section>
  );
};
