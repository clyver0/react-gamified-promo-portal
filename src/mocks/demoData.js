export const DEMO_TOKEN = "demo-portfolio-token-supera-2026";
export const DEMO_STORAGE_KEY = "supera_portfolio_demo_v1";

export const createInitialDemoState = () => ({
  user: {
    numero_documento: "12345678909",
    nome: "Mariana Silva Demo",
    dt_nascimento: "1994-06-15",
    sexo: "F",
    cependereco: "88015000",
    endereco: "Rua das Palmeiras",
    numero_endereco: "420",
    complemento: "Apto 302",
    bairro: "Centro",
    cidade: "Florianópolis",
    uf: "SC",
    telefone: "48999887766",
    email: "demo@portfolio.dev",
    receberMensagens: "1",
  },
  cupons: [
    {
      codigo: "SUPERAANIVDEMOONE",
      valor_total: "328.50",
      nome_filial: "Super A Atacadista — Florianópolis",
      cnpj_filial: "11222333000181",
      dt_emissao: "2026-05-08",
      dt_cadastro: "2026-05-08",
      total_produtos_participantes: 4,
    },
    {
      codigo: "SUPERAANIVDEMOTWO",
      valor_total: "215.90",
      nome_filial: "Super A Atacadista — Joinville",
      cnpj_filial: "11222333000262",
      dt_emissao: "2026-05-12",
      dt_cadastro: "2026-05-13",
      total_produtos_participantes: 2,
    },
    {
      codigo: "SUPERAANIVDEMOTHR",
      valor_total: "298.00",
      nome_filial: "Super A Atacadista — Blumenau",
      cnpj_filial: "11222333000343",
      dt_emissao: "2026-05-18",
      dt_cadastro: "2026-05-18",
      total_produtos_participantes: 3,
    },
  ],
  sorte: [10248391, 20481920, 30918472, 41203948, 51920384],
  chances: 3,
  gamePlayCount: 0,
  awards: [
    {
      desc_premio: "150",
      vale_compras: "SUPERA-150-DEMO01",
      dt_premio: "2026-05-14",
    },
  ],
  sacMessages: [],
});

export const DEMO_CAMPAIGN = {
  nome: "Aniversário de Prêmios Super A Atacadista",
  data_inicio_construct: "2025-01-01",
  data_cadastro_cupom_campanha: "2030-12-31",
  link_video: "",
};

export const DEMO_PRODUCTS = [
  { produto: "Café Tradicional 500g", marca: "3 Corações", ean: "7896005800010" },
  { produto: "Café Extra Forte 500g", marca: "3 Corações", ean: "7896005800027" },
  { produto: "Energético Baly Tropical 2L", marca: "Baly", ean: "7898916601014" },
  { produto: "Coca-Cola Original 2L", marca: "Coca-Cola", ean: "7894900011517" },
  { produto: "Coca-Cola Sem Açúcar 2L", marca: "Coca-Cola", ean: "7894900701517" },
  { produto: "Iogurte Natural Integral 170g", marca: "Danone", ean: "7891025101017" },
  { produto: "Bombom Ferrero Rocher 12 un", marca: "Ferrero", ean: "8000500037560" },
  { produto: "Queijo Mussarela Fatiado 300g", marca: "Galbani", ean: "7891008102017" },
  { produto: "Cerveja Long Neck 330ml Pack 6", marca: "Heineken", ean: "7893668300015" },
  { produto: "Ketchup Tradicional 397g", marca: "Heinz", ean: "7896102501018" },
  { produto: "Batata Pré-Frita Tradicional 1,5kg", marca: "McCain", ean: "7896200700016" },
  { produto: "Biscoito Cream Cracker 350g", marca: "M. Dias Branco", ean: "7896005001011" },
  { produto: "Vinho Tinto Seco Reserva 750ml", marca: "Miolo", ean: "7896592800011" },
  { produto: "Chocolate Lacta Ao Leite 80g", marca: "Mondelez", ean: "7622210601018" },
  { produto: "Suco de Laranja Integral 1,5L", marca: "Natural One", ean: "7898947741017" },
  { produto: "Achocolatado Nescau 370g", marca: "Nestlé", ean: "7891000100103" },
  { produto: "Creme Hidratante Milk 400ml", marca: "Nivea", ean: "4005808123456" },
  { produto: "Presunto Cozido Fatiado 200g", marca: "Pamplona", ean: "7896006700012" },
  { produto: "Batata Ruffles Original 115g", marca: "PepsiCo", ean: "7892840812345" },
  { produto: "Leite Integral UHT 1L", marca: "Piracanjuba", ean: "7898215151012" },
  { produto: "Energy Drink 250ml Pack 4", marca: "Red Bull", ean: "9002490100070" },
  { produto: "Lasanha Bolonhesa 600g", marca: "Sadia", ean: "7891515432109" },
  { produto: "Linguiça Toscana 800g", marca: "Seara", ean: "7894904012345" },
  { produto: "Sabão Líquido Omo Lavagem Perfeita 3L", marca: "Unilever", ean: "7891150054321" },
  { produto: "Farofa Pronta Tradicional 400g", marca: "Yoki", ean: "7891095001019" },
];

export const DEMO_WINNERS_SORTEIO = [
  {
    nome_premio: "Carro",
    dt_premio: "2026-05-25",
    nome: "Fernanda O. Costa",
    numero_documento: "234.***.***-11",
    filial: "Super A Florianópolis",
    cnpj_filial: "Super A Florianópolis",
    numero_da_sorte: "012-48391",
  },
  {
    nome_premio: "Moto",
    dt_premio: "2026-05-19",
    nome: "Ricardo M. Almeida",
    numero_documento: "512.***.***-45",
    filial: "Super A Joinville",
    cnpj_filial: "Super A Joinville",
    numero_da_sorte: "028-91042",
  },
  {
    nome_premio: "Moto",
    dt_premio: "2026-05-22",
    nome: "Juliana R. Santos",
    numero_documento: "789.***.***-30",
    filial: "Super A Blumenau",
    cnpj_filial: "Super A Blumenau",
    numero_da_sorte: "044-17583",
  },
];

export const DEMO_WINNERS_INSTANT = [
  {
    dt_saida_premio: "2026-05-18",
    desc_premio: "Vale-Compras R$ 150,00",
    nome: "Carlos E. Mendes",
    numero_documento: "456.***.***-22",
    nome_fantasia: "Super A Joinville",
    cnpj_loja: "Super A Joinville",
  },
  {
    dt_saida_premio: "2026-05-16",
    desc_premio: "Vale-Compras R$ 150,00",
    nome: "Patrícia L. Ferreira",
    numero_documento: "321.***.***-88",
    nome_fantasia: "Super A Florianópolis",
    cnpj_loja: "Super A Florianópolis",
  },
  {
    dt_saida_premio: "2026-05-14",
    desc_premio: "Vale-Compras R$ 150,00",
    nome: "Bruno H. Teixeira",
    numero_documento: "654.***.***-07",
    nome_fantasia: "Super A Itajaí",
    cnpj_loja: "Super A Itajaí",
  },
  {
    dt_saida_premio: "2026-05-11",
    desc_premio: "Vale-Compras R$ 150,00",
    nome: "Camila A. Ribeiro",
    numero_documento: "987.***.***-19",
    nome_fantasia: "Super A São José",
    cnpj_loja: "Super A São José",
  },
];

export const DEMO_FAQ = [
  {
    ds_nome_categoria: "Sobre a Promoção",
    ds_pergunta: "Como funciona a promoção Aniversário de Prêmios?",
    ds_resposta:
      "A cada R$ 150,00 em compras cadastradas com o Pin-code da nota fiscal, você recebe números da sorte para concorrer ao sorteio de 1 carro e 6 motos, além de chances extras para jogar no Balão Premiado e concorrer a vale-compras de R$ 150,00 na hora.",
  },
  {
    ds_nome_categoria: "Sobre a Promoção",
    ds_pergunta: "Este site é uma versão de demonstração?",
    ds_resposta:
      "Sim! Esta é uma versão pública de portfólio rodando 100% no navegador com um Mock Adapter REST + localStorage. Todos os dados, cupons, prêmios e ganhadores são fictícios.",
  },
  {
    ds_nome_categoria: "Cadastro e Cupons",
    ds_pergunta: "Como cadastrar um cupom nesta demonstração?",
    ds_resposta:
      "Acesse a área 'Cadastrar Cupons' e clique no botão 'Preencher Pin-code demo' para gerar automaticamente um código válido de 17 letras e testar o cadastro completo com atualização de saldo, números da sorte e chances no jogo.",
  },
  {
    ds_nome_categoria: "Cadastro e Cupons",
    ds_pergunta: "Qual o valor mínimo da compra para participar?",
    ds_resposta:
      "Compras a partir de R$ 150,00 geram participação na promoção. Produtos das marcas participantes aceleram suas chances de ganhar.",
  },
  {
    ds_nome_categoria: "Balão Premiado e Prêmios",
    ds_pergunta: "Como jogar no Balão Premiado?",
    ds_resposta:
      "Após fazer login, acesse 'Balão Premiado' no menu superior (ou clique em 'Jogar' em Meus Cupons) e escolha um dos 3 balões para estourar e descobrir na hora se ganhou um vale-compras.",
  },
  {
    ds_nome_categoria: "Balão Premiado e Prêmios",
    ds_pergunta: "Onde consulto os prêmios que já ganhei?",
    ds_resposta:
      "Todos os prêmios conquistados ficam registrados automaticamente na tela 'Meus Prêmios', com persistência local no seu navegador.",
  },
  {
    ds_nome_categoria: "Balão Premiado e Prêmios",
    ds_pergunta: "O que eu faço no caso de outras dúvidas?",
    ds_resposta:
      "Utilize o formulário de atendimento para enviar sua mensagem de demonstração.",
  },
];

export function loadDemoState() {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) {
      const initial = createInitialDemoState();
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch {
    const initial = createInitialDemoState();
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(initial));
    return initial;
  }
}

export function saveDemoState(state) {
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state));
}

export function resetDemoState() {
  const initial = createInitialDemoState();
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(initial));
  localStorage.removeItem("feedbackLastDayShowed");
  localStorage.removeItem("feedbackClicked");
  return initial;
}
