import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { VertexLogo } from './VertexLogo';
import './Header.css';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#inicio" className="header-brand" aria-label="VERTEX — Página inicial">
          <VertexLogo size="md" />
        </a>

        <nav className="header-nav" aria-label="Navegação principal">
          {siteConfig.navigation.map((item) => (
            <a key={item.href} href={item.href} className="header-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href="#contato" className="btn btn-primary btn-sm header-cta">
            Vamos conversar
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="mobile-toggle"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`} aria-hidden={!mobileOpen}>
        <nav className="mobile-nav" aria-label="Navegação móvel">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-link"
              onClick={handleNavClick}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contato"
            className="btn btn-primary mobile-cta"
            onClick={handleNavClick}
          >
            Vamos conversar
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
};
