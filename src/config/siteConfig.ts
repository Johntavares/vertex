export interface EcosystemProduct {
  id: 'trampou' | 'totumpdv' | 'revisa-ai' | 'meshmonitor' | 'informestre';
  name: string;
  category: string;
  description: string;
  accentColor: string;
  accentSecondary: string;
  /**
   * Adicione a URL oficial do produto quando disponível.
   * Quando preenchida, o botão "Conhecer projeto" será exibido automaticamente.
   */
  url: string;
}

export interface SolutionArea {
  number: string;
  id: 'software' | 'automation' | 'ai' | 'infrastructure';
  title: string;
  description: string;
}

export interface SocialLink {
  id: 'linkedin' | 'instagram' | 'github' | 'youtube';
  label: string;
  /**
   * Preencha com a URL oficial da rede social.
   * Links vazios não apontam para destinos fictícios.
   */
  url: string;
}

export const siteConfig = {
  brand: {
    name: 'VERTEX',
    slogan: 'Tecnologia que transforma ideias em soluções.',
    copyrightYear: 2026,
  },

  /**
   * Configurações de contato institucional.
   * Preencha com os canais oficiais da Vertex quando estiverem prontos.
   * Nenhum número, e-mail ou rede social fictícia é utilizado por padrão.
   */
  contact: {
    /** Exemplo: 'https://wa.me/5500000000000?text=Ol%C3%A1%2C%20gostaria%20de%20conversar%20com%20a%20Vertex.' */
    whatsappUrl: '',
    /** Exemplo: 'contato@vertex.com.br' */
    email: '',
    socials: [
      { id: 'linkedin', label: 'LinkedIn', url: '' },
      { id: 'instagram', label: 'Instagram', url: '' },
      { id: 'github', label: 'GitHub', url: '' },
    ] as SocialLink[],
  },

  navigation: [
    { label: 'Soluções', href: '#solucoes' },
    { label: 'Nosso Ecossistema', href: '#ecossistema' },
    { label: 'Sobre a Vertex', href: '#sobre' },
    { label: 'Contato', href: '#contato' },
  ],

  solutions: [
    {
      number: '01',
      id: 'software',
      title: 'Desenvolvimento de Software',
      description:
        'Sistemas personalizados, plataformas web, aplicações e produtos digitais.',
    },
    {
      number: '02',
      id: 'automation',
      title: 'Automação e Gestão',
      description:
        'Soluções para otimização de processos, gestão empresarial e automação comercial.',
    },
    {
      number: '03',
      id: 'ai',
      title: 'Inteligência Artificial',
      description:
        'Aplicação de inteligência artificial para tornar processos mais eficientes e inteligentes.',
    },
    {
      number: '04',
      id: 'infrastructure',
      title: 'Tecnologia e Infraestrutura',
      description:
        'Monitoramento, integração de sistemas e soluções tecnológicas para operações empresariais.',
    },
  ] as SolutionArea[],

  /**
   * Ecossistema de produtos próprios da Vertex.
   * Para ativar o botão "Conhecer projeto" em qualquer produto, basta preencher o campo `url`.
   */
  ecosystem: [
    {
      id: 'trampou',
      name: 'TRAMPOU',
      category: 'Marketplace de Serviços',
      description:
        'Marketplace digital que conecta clientes a profissionais e prestadores de serviços.',
      accentColor: '#38BDF8',
      accentSecondary: '#0284C7',
      url: '',
    },
    {
      id: 'totumpdv',
      name: 'TOTUMPDV',
      category: 'Automação Comercial',
      description:
        'Sistema de automação comercial para gestão de vendas e operações de varejo.',
      accentColor: '#3B82F6',
      accentSecondary: '#1D4ED8',
      url: '',
    },
    {
      id: 'revisa-ai',
      name: 'REVISA AI',
      category: 'Gestão Automotiva & IA',
      description:
        'Plataforma digital para gestão de orçamentos e relacionamento com clientes de oficinas mecânicas.',
      accentColor: '#A855F7',
      accentSecondary: '#7C3AED',
      url: '',
    },
    {
      id: 'meshmonitor',
      name: 'MESHMONITOR',
      category: 'Infraestrutura & Redes',
      description:
        'Solução de monitoramento e gestão de infraestrutura de redes Mesh, com foco em operações e conectividade.',
      accentColor: '#2DD4BF',
      accentSecondary: '#0D9488',
      url: '',
    },
    {
      id: 'informestre',
      name: 'INFORMESTRE',
      category: 'Educação & Tecnologia',
      description:
        'Projeto de educação e capacitação em informática e tecnologia.',
      accentColor: '#818CF8',
      accentSecondary: '#4F46E5',
      url: '',
    },
  ] as EcosystemProduct[],
};
