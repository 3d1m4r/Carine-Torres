export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Como funciona o desenvolvimento de um projeto?',
    answer:
      'O processo é conduzido de forma estruturada e colaborativa: iniciamos com o entendimento das suas necessidades e do espaço, seguimos para o estudo de layout e conceito visual, avançamos para o detalhamento técnico executável e finalizamos com a entrega da documentação completa para orientar a execução.',
  },
  {
    id: 'faq-2',
    question: 'Como funciona o primeiro atendimento?',
    answer:
      'No primeiro atendimento conversamos sobre os objetivos do projeto, a rotina de quem utilizará o espaço, referências estéticas e características do imóvel. Esse encontro permite alinhar expectativas e definir o escopo mais adequado para a sua necessidade.',
  },
  {
    id: 'faq-3',
    question: 'Quais informações são necessárias para iniciar?',
    answer:
      'Para dar início ao estudo, é útil reunir a planta baixa ou medidas aproximadas do imóvel, fotografias ou vídeos atuais do ambiente, além de uma lista com suas prioridades funcionais e referências visuais que traduzam o estilo desejado.',
  },
  {
    id: 'faq-4',
    question: 'Como são definidas as etapas do projeto?',
    answer:
      'As etapas são definidas de acordo com a complexidade e o escopo contratado — seja um projeto arquitetônico residencial completo, design de interiores ou planejamento pontual de ambientes. Em todos os casos, cada fase possui entregas claras e aprovação conjunta antes de avançar.',
  },
  {
    id: 'faq-5',
    question: 'O atendimento pode ser realizado remotamente?',
    answer:
      'Sim. O escritório oferece a possibilidade de atendimento remoto, com reuniões online estruturadas para alinhamento, apresentação de estudos e entrega digital completa dos arquivos técnicos, conforme a necessidade de cada projeto.',
  },
];
