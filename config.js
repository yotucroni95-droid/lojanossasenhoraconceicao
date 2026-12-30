// Dados oficiais da loja e chaves de funcionamento. Edite com cuidado.
// Modo: no endereço oficial (github.io) o site roda em "producao"; em qualquer outro endereço
// (prévia local, prévia da Órbita) roda em "teste", com preços e estoque fictícios identificados.
const host = typeof location !== 'undefined' ? location.hostname : '';
export const modo = host.endsWith('github.io') ? 'producao' : 'teste';

// Banco do painel da loja (Supabase). "chave" é a chave pública (anon/publishable): pode ficar no site,
// quem protege os dados são as regras do banco. NUNCA coloque aqui a chave "service_role" ou "secret".
// "site" separa esta loja das outras no mesmo banco da Órbita.
// Vazio = o site usa só o catálogo dos arquivos e o painel mostra como ativar.
export const banco = {url: 'https://mjtylmggvcafznwbntig.supabase.co', chave: 'sb_publishable_pOGa2QxNMNyQediSmB9b0A_CKhMapPS', site: 'conceicao', funcaoEquipe: 'quick-task'};

export const loja = {
  nome: 'Nossa Senhora da Conceição',
  // Decisão da loja (23/11/2026): o site não mostra preços; o cliente consulta pelo WhatsApp.
  // Exceção: ofertas de campanha com mostrarPrecos: true.
  exibirPrecos: false,
  // Link preservado por orientação do responsável. Confirmar o número completo antes de vendas reais.
  whatsapp: 'https://wa.me/558781715830',
  grupoVip: 'https://chat.whatsapp.com/Ft5fXalQAasKvRkS8qPTkF?s=cl&p=i&ilr=4&amv=0',
  instagram: 'https://www.instagram.com/lojanossasra.daconceicao/',
  enderecoLinhas: ['Rua do Progresso, Centro', 'Lagoa do Ouro — PE', 'CEP 55320-000'],
  mapa: 'https://share.google/IQlJpxaxf0zSdl4BJ',
  horarios: ['Segunda a sábado: 8h–12h e 14h–17h', 'Domingos: fechado'],
  canonico: 'https://yotucroni95-droid.github.io/lojanossasenhoraconceicao/'
};

// Entrega e retirada: "confirmada:false" mostra o texto como condição a confirmar com a equipe.
export const entrega = {
  retirada: { confirmada: false, frete: 0, texto: 'Retirada na loja, Rua do Progresso, Centro' },
  domicilio: { confirmada: false, tipo: 'cotacao', texto: 'Entrega no seu endereço: frete calculado pelo atendimento',
    // Frete grátis para cidades próximas: preencher SOMENTE após a loja confirmar a lista. Ex.: ['Lagoa do Ouro', 'Correntes']
    gratisPara: [] }
};

// Pagamento online. Sem conta comercial confirmada, fica ativo apenas no modo de teste.
export const pagamento = {
  ativoEmProducao: false,
  provedor: 'teste', // trocar pelo provedor real (ex.: mercadopago) quando houver conta e credenciais
  metodos: ['Pix', 'Cartão']
};

// Campanhas têm espaço e período próprios. Fora do período, somem da vitrine sem quebrar links.
// "ofertas" só recebe itens com preço confirmado pela loja: {produto, variante, preco, precoDe}.
export const campanhas = [
  {
    id: 'black-friday-2026',
    slug: 'black-friday',
    nome: 'Black Friday',
    chamada: 'Todos os produtos com preço de Black Friday. Consulte pelo WhatsApp.',
    // todosOsProdutos: a loja aplica preço de Black em todo o catálogo (preço não aparece no site; o cliente consulta).
    todosOsProdutos: true,
    anuncioDesde: '2026-11-20T00:00:00-03:00',
    inicio: '2026-11-23T00:00:00-03:00',
    fim: '2026-11-30T23:59:59-03:00',
    ofertas: []
  },
  {
    id: 'fecha-ano-2026',
    slug: 'fecha-ano',
    nome: 'Operação Fecha Ano',
    chamada: 'Colchões e camas box com preço de promoção. Compre pelo WhatsApp.',
    // mostrarPrecos: os preços destas ofertas aparecem mesmo com exibirPrecos: false (autorizado em 30/12/2026).
    mostrarPrecos: true,
    visual: 'vibrante',
    anuncioDesde: '2026-12-30T00:00:00-03:00',
    inicio: '2026-12-30T00:00:00-03:00',
    fim: '2027-01-09T23:59:59-03:00',
    // Preços enviados pela loja em 30/12/2026. precoDe = preço que a loja postou no grupo Produtos em 01/12
    // (Oxford: 10/12). Os valores "de" da lista de 30/12 não foram praticados e não devem ser usados.
    ofertas: [
      {produto: 'colchao-oxford', variante: 'casal', preco: 1099.99, precoDe: 1399.99, aviso: 'Preço só do colchão. Base vendida à parte.'},
      {produto: 'colchao-ouro-d20', variante: 'casal', preco: 399.99},
      {produto: 'colchao-ouro-d20', variante: 'solteiro', preco: 199.99},
      {produto: 'colchao-ouro-d20', variante: 'solteiro-284', preco: 199.99},
      {produto: 'colchao-lotus', variante: 'casal-17', preco: 749.99, precoDe: 799.99},
      {produto: 'colchao-lotus', variante: 'solteiro-17', preco: 469.99, precoDe: 549.99},
      {produto: 'cama-delicato-auxiliar', variante: 'solteirao', preco: 1499.99},
      {produto: 'cama-box-auxiliar-cinza', variante: 'solteirao', preco: 799.99, precoDe: 875.99},
      {produto: 'cama-box-casal-bonssonhos', variante: 'casal', preco: 399.99, precoDe: 459.99},
      {produto: 'cama-box-pillow-bonsono', variante: 'casal', preco: 749.99},
      {produto: 'colchao-odin', variante: 'conjunto', preco: 2969.99, precoDe: 3599.99},
      {produto: 'colchao-realeza-titanio', variante: 'conjunto', preco: 3299.99},
      {produto: 'colchao-zeus', variante: 'solteirao', preco: 999.99, aviso: 'Preço só do colchão. Base vendida à parte.'}
    ]
  }
];

// Métricas de visitas (Google Analytics 4). Crie a propriedade em analytics.google.com e cole aqui o código "G-XXXXXXX".
// Vazio = nenhuma métrica é coletada.
export const metricas = {googleAnalytics: ''};
