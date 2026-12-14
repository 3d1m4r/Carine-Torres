export interface SiteConfig {
  brand: {
    name: string;
    subtitle: string;
    fullTitle: string;
    logoUrl: string;
  };
  hero: {
    kicker: string;
    subtitle: string;
    headline: string;
    description: string;
    primaryCta: string;
    desktopImage: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
    mobileImage: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
  };
  manifesto: {
    headline: string;
    body: string;
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    education: Array<{
      year: string;
      course: string;
      institution: string;
    }>;
    portrait: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
  };
  contact: {
    kicker: string;
    headline: string;
    description: string;
    whatsappUrl: string;
    whatsappCtaLabel: string;
    instagram: {
      handle: string;
      url: string;
    };
    mapsUrl: string;
  };
  navigation: Array<{
    label: string;
    href: string;
    sectionId: string;
  }>;
}

export const siteConfig: SiteConfig = {
  brand: {
    name: 'Carine Torres',
    subtitle: 'Arquitetura • Interiores',
    fullTitle: 'Carine Torres | Arquitetura • Interiores',
    logoUrl: '/assets/aistudio/LOGO_5b9bb384.jpg',
  },
  hero: {
    kicker: 'Carine Torres',
    subtitle: 'Arquitetura • Interiores',
    headline: 'Espaços que traduzem sua essência.',
    description:
      'Projetos residenciais e interiores pensados para unir estética, funcionalidade e conforto em cada detalhe.',
    primaryCta: 'Agendar conversa',
    desktopImage: {
      src: '/assets/aistudio/639949327_18561072811054736_5613053267308581025_n_2a3a48de.jpg',
      alt: 'Projeto de arquitetura e interiores com área social integrada',
      width: 1440,
      height: 810,
    },
    mobileImage: {
      src: '/assets/aistudio/468553874_17989989734755720_6365486117826040115_n_d33472e9.jpg',
      alt: 'Projeto de arquitetura e interiores residencial',
      width: 1440,
      height: 1791,
    },
  },
  manifesto: {
    headline: 'Mais do que criar espaços, projetamos experiências para viver.',
    body: 'Cada ambiente carrega um ritmo próprio — unindo estética, funcionalidade, conforto e planejamento eficiente para sair do papel com fidelidade.',
  },
  about: {
    kicker: 'Sobre',
    title: 'Uma arquitetura que começa pelas pessoas.',
    paragraphs: [
      'Carine Torres é arquiteta e designer de interiores, fundadora do escritório Carine Torres | Arquitetura e Interiores.',
      'Graduada em Design de Interiores pelo UniCEUB em 2015 e em Arquitetura pela UniEvangélica em 2021.',
      'Sua paixão pela arquitetura a levou a especializar-se em projetos residenciais, com o propósito de oferecer soluções compatíveis e executáveis, criando projetos que vão além da estética, priorizando a funcionalidade, o conforto e um planejamento eficiente e personalizado para cada cliente.',
    ],
    education: [
      {
        year: '2015',
        course: 'Design de Interiores',
        institution: 'UniCEUB',
      },
      {
        year: '2021',
        course: 'Arquitetura',
        institution: 'UniEvangélica',
      },
    ],
    portrait: {
      src: '/assets/aistudio/IMG_CARINA_c875e781.jpg',
      alt: 'Carine Torres — Arquiteta e Designer de Interiores',
      width: 1080,
      height: 1350,
    },
  },
  contact: {
    kicker: 'Contato',
    headline: 'Vamos transformar suas ideias em espaços únicos?',
    description:
      'Conte um pouco sobre o que você deseja construir ou transformar. Será um prazer conhecer seu projeto.',
    whatsappUrl: 'https://wa.me/+5562993699665',
    whatsappCtaLabel: 'Agendar conversa',
    instagram: {
      handle: '@arq.carinetsousa',
      url: 'https://www.instagram.com/arq.carinetsousa/',
    },
    mapsUrl: 'https://maps.app.goo.gl/SYKcJ8HqVueqNcSW7',
  },
  navigation: [
    { label: 'Início', href: '#inicio', sectionId: 'inicio' },
    { label: 'Sobre', href: '#sobre', sectionId: 'sobre' },
    { label: 'Projetos', href: '#projetos', sectionId: 'projetos' },
    { label: 'Serviços', href: '#servicos', sectionId: 'servicos' },
    { label: 'Contato', href: '#contato', sectionId: 'contato' },
  ],
};
