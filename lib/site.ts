export const site = {
  url: 'https://www.dpsemrisco.com.br',
  brand: 'DP Sem Risco',
  owner: 'Anderson Luiz de Oliveira',
  whatsappDisplay: '(61) 99955-1292',
  whatsappLink: 'https://wa.me/5561999551292',
  email: 'anderson@dpsemrisco.com.br',
  instagramHandle: '@dpsemrisco',
  instagramLink: 'https://instagram.com/dpsemrisco',
  hours: 'Segunda a sexta, das 9h às 18h',
} as const

export const nav = [
  { label: 'Empresas', href: '/#empresas' },
  { label: 'Advocacia', href: '/#atuacao' },
  { label: 'Responsáveis', href: '/#responsaveis' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Notícias', href: '/noticias' },
  { label: 'Contato', href: '/#contato' },
] as const

export const parceiro = {
  nome: 'MA Contabilidade',
  responsavel: 'Marcos André de Sales Macedo Carneiro',
  crc: 'CRC/DF nº 031363',
} as const

export const responsaveis = [
  {
    empresa: 'DP Sem Risco',
    nome: 'Anderson Luiz de Oliveira',
    funcao: 'CRA/DF nº 03-04438 (Tecnólogo)',
    itens: [
      'Departamento pessoal e folha de pagamento',
      'Cálculos trabalhistas e liquidações',
      'Apoio técnico à advocacia, com prática em PJe-Calc',
      'Formação em Perícia Trabalhista',
    ],
  },
  {
    empresa: 'MA Contabilidade',
    nome: 'Marcos André de Sales Macedo Carneiro',
    funcao: 'Contador, CRC/DF nº 031363',
    itens: [
      'Contabilidade, escrituração e rotinas fiscais',
      'Balancetes e relatórios contábeis',
      'Planejamento tributário e obrigações acessórias',
      'Perícia contábil, em atuação própria do contador',
    ],
  },
] as const
