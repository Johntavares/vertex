import React, { useEffect, useState } from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import './Hero.css';

export const Hero: React.FC = () => {
  const [parallax, setParallax] = useState({ x: 0, y: 0, scrollY: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleScroll = () => {
      const y = Math.min(window.scrollY, 800);
      setParallax((prev) => ({ ...prev, scrollY: y }));
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setParallax((prev) => ({ ...prev, x: nx, y: ny }));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section id="inicio" className="hero">
      {/* Ambient architectural background geometry */}
      <div className="hero-bg" aria-hidden="true">
        <div
          className="hero-glow hero-glow--blue"
          style={{
            transform: `translate3d(${parallax.x * -18}px, ${parallax.y * -14 + parallax.scrollY * 0.12}px, 0)`,
          }}
        />
        <div
          className="hero-glow hero-glow--purple"
          style={{
            transform: `translate3d(${parallax.x * 16}px, ${parallax.y * 12 + parallax.scrollY * 0.08}px, 0)`,
          }}
        />

        {/* Subtle geometric constellation & rings */}
        <svg
          className="hero-geometry-svg"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="hero-line-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <circle cx="1140" cy="410" r="340" stroke="url(#hero-line-grad)" strokeWidth="1" />
          <circle
            cx="1140"
            cy="410"
            r="460"
            stroke="rgba(255,255,255,0.045)"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
          <line x1="80" y1="0" x2="80" y2="900" stroke="rgba(255,255,255,0.035)" />
          <line x1="0" y1="680" x2="620" y2="680" stroke="rgba(255,255,255,0.04)" />
          {/* Precision dots */}
          <circle cx="80" cy="210" r="2.5" fill="#38BDF8" fillOpacity="0.65" />
          <circle cx="80" cy="680" r="3" fill="#7C3AED" fillOpacity="0.8" />
          <circle cx="520" cy="140" r="2" fill="#FFFFFF" fillOpacity="0.35" />
          <circle cx="690" cy="740" r="2.5" fill="#3B82F6" fillOpacity="0.55" />
          <circle cx="1310" cy="160" r="3" fill="#38BDF8" fillOpacity="0.5" />
        </svg>
      </div>

      <div className="container hero-container">
        {/* Left Column — Institutional Message */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>VERTEX TECHNOLOGY</span>
          </div>

          <h1 className="hero-title">
            Transformando ideias em{' '}
            <span className="hero-title-accent">soluções tecnológicas.</span>
          </h1>

          <p className="hero-description">
            Desenvolvemos softwares, plataformas digitais e soluções inteligentes que
            conectam pessoas, simplificam processos e impulsionam negócios.
          </p>

          <div className="hero-actions">
            <a href="#solucoes" className="btn btn-primary">
              Conheça nossas soluções
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#contato" className="btn btn-secondary">
              <MessageSquare size={16} aria-hidden="true" />
              Fale com a Vertex
            </a>
          </div>
        </div>

        {/* Right Column — High-Impact 3D Tech Composition */}
        <div
          className="hero-visual"
          style={{
            transform: `translate3d(${parallax.x * 12}px, ${parallax.y * 10 + parallax.scrollY * -0.06}px, 0)`,
          }}
        >
          <div className="hero-visual-stage">
            {/* Orbital precision ring */}
            <div className="hero-orbit-ring" aria-hidden="true" />

            {/* Custom 3D rendered artwork seamlessly blended into #08072F */}
            <div className="hero-artwork-frame">
              <img
                src="/hero-visual.jpg"
                alt="Ilustração tecnológica 3D da Vertex representando desenvolvimento de software, inteligência artificial e conexões digitais"
                className="hero-artwork-img"
                loading="eager"
                decoding="async"
              />
            </div>

            {/* Subtle floating geometric vertex accents */}
            <div className="hero-node hero-node--top" aria-hidden="true">
              <span className="hero-node-dot" />
              <span className="hero-node-label">Engenharia &amp; IA</span>
            </div>

            <div className="hero-node hero-node--bottom" aria-hidden="true">
              <span className="hero-node-dot hero-node-dot--purple" />
              <span className="hero-node-label">Ecossistema Digital</span>
            </div>
          </div>
        </div>
      </div>

      {/* Discrete scroll indicator bottom-left */}
      <div className="container hero-footer">
        <a href="#sobre" className="scroll-indicator" aria-label="Rolar para saber mais sobre a Vertex">
          <span className="scroll-indicator-track" aria-hidden="true">
            <span className="scroll-indicator-bar" />
          </span>
          <span className="scroll-indicator-text">Explorar</span>
        </a>
      </div>
    </section>
  );
};
