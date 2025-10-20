export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  route: string;
  color: string;
}

export const MODULES: Module[] = [
  {
    id: 'multimetro',
    title: 'Multímetro na Prática',
    description: 'Aprenda a usar o multímetro com simulações interativas',
    icon: 'gauge',
    route: '/multimetro',
    color: '#007BFF',
  },
  {
    id: 'circuitos',
    title: 'Circuitos Residenciais',
    description: 'Entenda e monte circuitos elétricos interativos',
    icon: 'circuit-board',
    route: '/circuitos',
    color: '#06B6D4',
  },
  {
    id: 'calculadoras',
    title: 'Calculadoras Elétricas',
    description: 'Calcule potência, fios, consumo e disjuntores',
    icon: 'calculator',
    route: '/calculadoras',
    color: '#FFC107',
  },
  {
    id: 'conceitos',
    title: 'Conceitos Fundamentais',
    description: 'Lei de Ohm, corrente, tensão e muito mais',
    icon: 'book-open',
    route: '/conceitos',
    color: '#10B981',
  },
  {
    id: 'dicionario',
    title: 'Dicionário Elétrico',
    description: 'Termos técnicos explicados de forma simples',
    icon: 'book-text',
    route: '/dicionario',
    color: '#8B5CF6',
  },
  {
    id: 'quiz',
    title: 'Quiz Interativo',
    description: 'Teste seus conhecimentos e aprenda com feedbacks',
    icon: 'brain',
    route: '/quiz',
    color: '#EC4899',
  },
  {
    id: 'guia',
    title: 'Guia Rápido',
    description: 'Tabelas, checklists e boas práticas',
    icon: 'clipboard-list',
    route: '/guia',
    color: '#F59E0B',
  },
];
