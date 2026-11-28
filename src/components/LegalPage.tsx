import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { VertexLogo } from './VertexLogo';
import { siteConfig } from '../config/siteConfig';
import './LegalPage.css';

interface LegalPageProps {
  type: 'privacidade' | 'termos';
  onBack: () => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ type, onBack }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [type]);

  const isPrivacy = type === 'privacidade';

  return (
    <div className="legal-page">
      <header className="legal-header">
        <div className="container legal-header-inner">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
            aria-label="VERTEX — Página inicial"
          >
            <VertexLogo size="md" />
          </a>

          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
            <ArrowLeft size={15} aria-hidden="true" />
            Voltar ao site
          </button>
        </div>
      </header>

      <main className="container legal-main">
        <article className="legal-article">
          <span className="eyebrow">
            {isPrivacy ? 'Transparência & LGPD' : 'Condições Institucionais'}
          </span>
          <h1 className="section-title legal-title">
            {isPrivacy ? 'Política de Privacidade' : 'Termos de Uso'}
          </h1>
          <p className="legal-updated">Última atualização: {siteConfig.brand.copyrightYear}</p>

          {isPrivacy ? (
            <div className="legal-body">
              <section>
                <h2>1. Compromisso com a Privacidade</h2>
                <p>
                  A <strong>VERTEX</strong> respeita a privacidade de todos os visitantes e
                  usuários de seus canais digitais, em conformidade com a Lei Geral de Proteção de
                  Dados Pessoais (LGPD — Lei nº 13.709/2018).
                </p>
              </section>

              <section>
                <h2>2. Coleta e Uso de Informações</h2>
                <p>
                  Este site institucional não coleta dados pessoais sensíveis de forma automática.
                  Informações fornecidas voluntariamente por meio de canais de contato são
                  utilizadas exclusivamente para atendimento, parcerias e comunicação institucional.
                </p>
              </section>

              <section>
                <h2>3. Cookies e Google AdSense</h2>
                <p>
                  Podemos utilizar cookies técnicos e serviços de terceiros, incluindo o{' '}
                  <strong>Google AdSense</strong>, para exibir anúncios relevantes e medir o
                  desempenho do site. O Google utiliza cookies (como o cookie DART) para exibir
                  anúncios com base nas visitas anteriores do usuário a este e a outros sites na
                  internet.
                </p>
                <p>
                  O usuário pode desativar a personalização de anúncios a qualquer momento nas{' '}
                  <a
                    href="https://adssettings.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Configurações de Anúncios do Google
                  </a>{' '}
                  ou gerenciar cookies diretamente nas configurações do seu navegador.
                </p>
              </section>

              <section>
                <h2>4. Links para Produtos do Ecossistema e Terceiros</h2>
                <p>
                  Nosso site pode conter links para produtos próprios do Ecossistema Vertex e
                  plataformas externas. Cada produto ou serviço externo possui suas próprias
                  políticas de privacidade e termos específicos.
                </p>
              </section>

              <section>
                <h2>5. Direitos do Titular</h2>
                <p>
                  Você pode solicitar esclarecimentos sobre o tratamento de dados ou exercer seus
                  direitos previstos na LGPD entrando em contato pelos canais oficiais disponíveis
                  na seção de Contato deste site.
                </p>
              </section>
            </div>
          ) : (
            <div className="legal-body">
              <section>
                <h2>1. Aceitação dos Termos</h2>
                <p>
                  Ao acessar e navegar pelo site institucional da <strong>VERTEX</strong>, você
                  concorda com estes Termos de Uso e com a legislação brasileira aplicável.
                </p>
              </section>

              <section>
                <h2>2. Propriedade Intelectual</h2>
                <p>
                  Todo o conteúdo disponibilizado neste site — incluindo marca, logotipo, textos,
                  elementos gráficos, identidades visuais dos produtos do Ecossistema Vertex e
                  código — é de propriedade da Vertex e protegido pelas leis de propriedade
                  intelectual.
                </p>
              </section>

              <section>
                <h2>3. Uso Adequado</h2>
                <p>
                  O visitante compromete-se a utilizar o site de forma lícita, sem tentar comprometer
                  sua disponibilidade, integridade ou segurança, nem reproduzir conteúdos sem
                  autorização prévia.
                </p>
              </section>

              <section>
                <h2>4. Produtos e Serviços</h2>
                <p>
                  As informações apresentadas sobre áreas de atuação e produtos do Ecossistema
                  Vertex possuem caráter institucional e informativo, podendo ser atualizadas pela
                  Vertex a qualquer momento sem aviso prévio.
                </p>
              </section>

              <section>
                <h2>5. Alterações destes Termos</h2>
                <p>
                  Estes Termos de Uso podem ser atualizados periodicamente para refletir melhorias
                  em nossos serviços ou exigências legais.
                </p>
              </section>
            </div>
          )}
        </article>
      </main>
    </div>
  );
};
