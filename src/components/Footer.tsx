import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { VertexLogo } from './VertexLogo';
import './Footer.css';

interface FooterProps {
  onNavigateLegal?: (page: 'privacidade' | 'termos') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateLegal }) => {
  const { brand, navigation, solutions, contact } = siteConfig;
  const configuredSocials = contact.socials.filter((s) => s.url && s.url.trim().length > 0);

  const handleLegalClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: 'privacidade' | 'termos'
  ) => {
    if (onNavigateLegal) {
      e.preventDefault();
      onNavigateLegal(page);
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <a href="#inicio" aria-label="VERTEX — Voltar ao topo">
              <VertexLogo size="md" />
            </a>
            <p className="footer-slogan">{brand.slogan}</p>
          </div>

          {/* Institutional Navigation */}
          <div className="footer-col">
            <h3 className="footer-heading">Institucional</h3>
            <ul className="footer-list">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="footer-col">
            <h3 className="footer-heading">Nossas Soluções</h3>
            <ul className="footer-list">
              {solutions.map((item) => (
                <li key={item.id}>
                  <a href="#solucoes" className="footer-link">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="footer-col">
            <h3 className="footer-heading">Contato</h3>
            <ul className="footer-list">
              <li>
                <a href="#contato" className="footer-link">
                  Fale com a Vertex
                </a>
              </li>
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className="footer-link">
                    {contact.email}
                  </a>
                </li>
              )}
              {configuredSocials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link footer-link--external"
                  >
                    {social.label}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {brand.copyrightYear} {brand.name}. Todos os direitos reservados.
          </p>
          <div className="footer-legal">
            <a
              href="/privacidade"
              className="footer-legal-link"
              onClick={(e) => handleLegalClick(e, 'privacidade')}
            >
              Política de Privacidade
            </a>
            <span className="footer-legal-sep" aria-hidden="true">
              ·
            </span>
            <a
              href="/termos"
              className="footer-legal-link"
              onClick={(e) => handleLegalClick(e, 'termos')}
            >
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
