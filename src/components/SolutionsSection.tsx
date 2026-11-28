import React from 'react';
import { Code2, Workflow, Cpu, Network } from 'lucide-react';
import { siteConfig, type SolutionArea } from '../config/siteConfig';
import './SolutionsSection.css';

const solutionIcons: Record<SolutionArea['id'], React.ReactNode> = {
  software: <Code2 size={22} strokeWidth={1.6} aria-hidden="true" />,
  automation: <Workflow size={22} strokeWidth={1.6} aria-hidden="true" />,
  ai: <Cpu size={22} strokeWidth={1.6} aria-hidden="true" />,
  infrastructure: <Network size={22} strokeWidth={1.6} aria-hidden="true" />,
};

export const SolutionsSection: React.FC = () => {
  return (
    <section id="solucoes" className="solutions-section">
      <div className="container">
        <div className="solutions-header reveal">
          <span className="eyebrow">Áreas de Atuação</span>
          <h2 className="section-title solutions-title">
            Tecnologia aplicada a diferentes necessidades.
          </h2>
        </div>

        <div className="solutions-matrix">
          {siteConfig.solutions.map((item, idx) => (
            <article
              key={item.id}
              className={`solution-item reveal reveal-delay-${idx + 1}`}
            >
              <div className="solution-top">
                <span className="solution-number">{item.number}</span>
                <span className="solution-icon">{solutionIcons[item.id]}</span>
              </div>

              <h3 className="solution-title">{item.title}</h3>
              <p className="solution-description">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
