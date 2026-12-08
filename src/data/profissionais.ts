export interface Profissional {
  nome: string;
  area: string[];
  cidade?: string;
  endereco?: string;
  whats: string;
  insta?: string;
  uberConfianca?: boolean;
}

export const PESSOAS: Profissional[] = [
  {
    nome: 'Maria Eduarda',
    area: ['Fisioterapia', 'Massoterapia'],
    cidade: 'São Paulo',
    endereco: 'Morumbi',
    whats: '5511979948096',
    insta: '@Coutinho.studio',
  },
  {
    nome: 'Bianca Souza',
    area: ['Confeitaria', 'Videomaker'],
    cidade: 'São Paulo',
    endereco: 'Online e Pompeia',
    whats: '5511970320107',
    insta: '@biiisousa',
  },
  {
    nome: 'Gabrielle Tavares',
    area: ['Nutricionista'],
    cidade: 'São Paulo',
    endereco: 'R. Agostinho Rodrigues Filho',
    whats: '5511983650125',
    insta: '@nutri.gabtavares',
  },
  {
    nome: 'Alessandra Santana',
    area: ['Designer Unhas'],
    cidade: 'Minas Gerais',
    endereco: 'Rua mercúrio 3',
    whats: '5531984623251',
    insta: '@alessandrasantananails',
  },
  {
    nome: 'Emanoely Marchesi',
    area: ['Corretora de Imóveis'],
    cidade: 'São Paulo',
    endereco: 'Online e entre outras regiões',
    whats: '5511916540306',
    insta: '@Corretora_mavora',
  },
  {
    nome: 'Janaina Campos',
    area: ['Mentorias sobre criacao de conteúdo', 'Videomaker', 'Social mídia'],
    cidade: 'Paraná',
    endereco: 'Online',
    whats: '5541996948538',
    insta: '@orbitacontent_',
  },
  {
    nome: 'Larissa Alencar',
    area: ['Corretora de Imóveis'],
    cidade: 'São Paulo',
    endereco: 'Online e São Paulo',
    whats: '5511993566144',
    insta: '@Alaska_curyvendas',
  },
  {
    nome: 'Juliana Jordão',
    area: [
      'Massagem Terapeutica',
      'Drenagem linfática',
      'Liberação miofascial com ventosa',
      'Aulas de Hatha Yoga',
      'Leitura Baralho Cigano',
    ],
    cidade: 'São Paulo',
    endereco: 'Av Sargento Geraldo Sant’ana e Online',
    whats: '5511984981644',
    insta: '@jujordaoo_',
  },
  {
    nome: 'Luana Canovas',
    area: ['Arquitetura', 'Gerente de obras'],
    cidade: 'São Paulo',
    endereco: 'Online',
    whats: '5511963159300',
    insta: '@cria_arq',
  },
  {
    nome: 'Thaissa Cerqueira',
    area: ['Psicoterapia'],
    cidade: 'São Paulo',
    endereco: 'Online',
    whats: '5511959170633',
    insta: 'thaicerqueira.psi',
  },
  {
    nome: 'Thamires Duarte',
    area: [
      'Produtos médicos (geis para cicatrização e feridas, fitas de silicone, anti-sépticos etc)',
    ],
    cidade: 'São Paulo',
    endereco: 'Online',
    whats: '5511981287917',
    insta: '@thamiduartecomercial',
  },
  {
    nome: 'Maria e Iza',
    area: ['Cameras digitais'],
    cidade: 'São Paulo',
    endereco: 'Online',
    whats: '5511964433760',
    insta: '@cybergirls.br',
  },
  {
    nome: 'Amanda Silva',
    area: ['Beleza', 'Sobrancelhas', 'Cilios', 'Lábios'],
    cidade: 'São Paulo',
    endereco: 'Atendimento a domicílio',
    whats: '5511947978184',
    insta: '@amanda.vbeauty',
  },
  {
    nome: 'Brenna Veloso',
    area: ['Odontológico', 'Harmonização orofacial'],
    cidade: 'São Paulo',
    endereco: 'Avenida Mitsuke, 580 Jardim Cruzeiro',
    whats: '5511934764247',
    insta: '@drabrennaveloso',
  },
  {
    nome: 'Tayna de Paula',
    area: ['Serviços financeiros', 'Serviços Administrativos'],
    cidade: 'São Paulo',
    endereco: 'Brás ou Online',
    whats: '5511953559212',
    insta: '@_tdepaula',
  },
  {
    nome: 'Dery Teixeira',
    area: ['Vendas de Imoveis'],
    cidade: 'São Paulo',
    endereco: 'São Paulo',
    whats: '5511944852712',
    insta: '@dery_teixeira',
  },
  {
    nome: 'Fernanda Hellen',
    area: ['Social mídia', 'Filmaker Mobile', 'Fotografia'],
    cidade: 'São Paulo',
    endereco: 'São Paulo',
    whats: '5511982437683',
    insta: '@Fehelleng',
  },
  {
    nome: 'Isabella Batista',
    area: ['Redução de danos', 'Protetores auriculares'],
    cidade: 'Rio de Janeiro',
    endereco: 'Online e RJ',
    whats: '5521971488115',
    insta: '@bellxearplugs',
  },
  {
    nome: 'Talita Galbiatti',
    area: ['Personal trainer'],
    cidade: 'São Paulo',
    endereco: 'Pedreira SP e Online',
    whats: '5519998842540',
    insta: '@talitagalbiatti',
  },
  {
    nome: 'Stephanie Christie',
    area: ['Fotografia'],
    cidade: 'São Paulo',
    endereco: 'SP',
    whats: '5511964499260',
    insta: '@mobframe',
  },
  {
    nome: 'Ana Tavares',
    area: ['Aulas de Inglês'],
    cidade: 'São Paulo',
    endereco: 'Online',
    whats: '5511976331142',
    insta: '@aninha_tavaresm',
  },
  {
    nome: 'Thiana Aguida',
    area: ['Fonoaudióloga- paciente pós AVC'],
    cidade: 'São Paulo',
    endereco: 'ABC-SP',
    whats: '5511974854656',
    insta: '@Fgathianaaguida',
  },
  {
    nome: 'Amanda Aguiar',
    area: ['Aulas de Inglês'],
    cidade: 'Paraná',
    endereco: 'Online',
    whats: '5545974009057',
    insta: '@amandaroag',
  },
  {
    nome: 'Sayuri Rodrigues',
    area: ['Designer Unhas'],
    cidade: 'São Paulo',
    endereco: 'Marajoara-Santo André',
    whats: '5511912734388',
    insta: '@sayuri.naildesigner',
  },
  {
    nome: 'Yasmin Zorzan',
    area: ['Sites', 'Aplicativos'],
    cidade: 'São Paulo',
    endereco: 'Online',
    whats: '5511952708446',
    insta: '@Zorzany',
  },
];

export const UBER_CONFIANCA: Profissional[] = [
  {
    nome: 'Thiago Macedo',
    area: ['Uber de Confiança'],
    cidade: 'São Paulo e Regiões',
    whats: '5511914308039',
    uberConfianca: true,
  },
  {
    nome: 'Víctor Rezende',
    area: ['Uber de Confiança'],
    cidade: 'São Paulo e Regiões',
    whats: '5535984738650',
    uberConfianca: true,
  },
];

// Lista completa pesquisável no diretório geral (25 profissionais + motoristas de confiança)
export const profissionais: Profissional[] = [...PESSOAS, ...UBER_CONFIANCA];

export const ADMIN_CONTACTS = [
  {
    name: 'Maria Eduarda',
    whatsappUrl: 'https://wa.me/5511979948096',
  },
  {
    name: 'Thayna Laurinda',
    whatsappUrl: 'https://wa.me/5511953625264',
  },
] as const;
