export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export const servicesData: ServiceItem[] = [
  {
    number: '01',
    title: 'Projetos arquitetônicos residenciais',
    description:
      'Concepção arquitetônica residencial voltada à implantação, conforto ambiental, proporção e viabilidade construtiva.',
  },
  {
    number: '02',
    title: 'Design de interiores',
    description:
      'Desenvolvimento completo de ambientes internos com atenção a materiais, marcenaria, iluminação e conforto cotidiano.',
  },
  {
    number: '03',
    title: 'Planejamento de ambientes',
    description:
      'Organização de fluxos, ergonomia e usos específicos para aproveitar o potencial de cada espaço com clareza.',
  },
  {
    number: '04',
    title: 'Consultoria e soluções personalizadas',
    description:
      'Direcionamento técnico e estético sob medida para escolhas de acabamentos, layout e adequações funcionais.',
  },
];
