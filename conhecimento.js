"use strict";

/*
 * conhecimento.js — Base de conhecimento do Chatbot de Atendimento Inteligente.
 *
 * Cada intenção reúne:
 *  - palavrasChave: termos que indicam o assunto (sem acento, minúsculas);
 *  - exemplos: frases típicas de clientes, usadas para dar bônus de
 *    similaridade quando a mensagem é parecida com um exemplo;
 *  - respostas: 2 a 3 variações — o app.js sorteia uma a cada atendimento.
 *
 * Para ensinar um assunto novo ao bot, basta adicionar um objeto a esta lista.
 */

const BASE_CONHECIMENTO = [
  {
    id: "saudacao",
    nome: "Saudação",
    palavrasChave: ["oi", "ola", "bom dia", "boa tarde", "boa noite", "opa", "e ai", "hey"],
    exemplos: ["oi", "olá, tudo bem?", "bom dia", "boa tarde, preciso de ajuda"],
    respostas: [
      "Olá! 👋 Que bom falar com você. Posso ajudar com rastreio de carga, prazos de entrega, cotação de frete, documentos, pagamentos e muito mais. O que você precisa?",
      "Oi! Seja bem-vindo(a) ao atendimento da TransLog. Digite sua dúvida ou escolha um dos tópicos sugeridos abaixo. 😊",
      "Olá! Estou por aqui para ajudar. Quer rastrear uma carga, cotar um frete ou saber um prazo de entrega?"
    ]
  },
  {
    id: "rastreio",
    nome: "Rastreio de carga",
    palavrasChave: [
      "rastreio", "rastrear", "rastreamento", "onde esta", "onde esta minha",
      "carga", "encomenda", "pedido", "mercadoria", "status", "localizar",
      "localizacao", "chegou", "codigo de rastreio", "acompanhar"
    ],
    exemplos: [
      "onde está minha carga?",
      "quero rastrear minha encomenda",
      "como acompanho meu pedido?",
      "minha mercadoria já chegou?",
      "qual o status da minha entrega?"
    ],
    respostas: [
      "Para rastrear sua carga, informe o código de rastreio (ele está no CT-e ou no e-mail de confirmação do envio, no formato TL123456BR). Com ele, você acompanha cada etapa: coleta, em trânsito, em rota de entrega e entregue. Se preferir, me passe o número da nota fiscal que eu explico o próximo passo. 📦",
      "Você pode acompanhar sua encomenda com o código de rastreio enviado por e-mail/SMS após a coleta. As atualizações aparecem a cada nova movimentação da carga. Ainda não recebeu o código? Ele costuma ser enviado em até 2 horas após a coleta — confira também a caixa de spam.",
      "Claro! O rastreio mostra a localização atual e a previsão de entrega da sua carga. Tenha em mãos o código de rastreio ou o número do CT-e. Se o status estiver parado há mais de 48h, posso te orientar a falar com um atendente humano."
    ]
  },
  {
    id: "prazos",
    nome: "Prazos de entrega",
    palavrasChave: [
      "prazo", "prazos", "quando chega", "quanto tempo", "demora", "entrega",
      "previsao", "dias uteis", "atraso", "atrasado", "urgente", "rapido"
    ],
    exemplos: [
      "qual o prazo de entrega?",
      "quanto tempo demora para chegar?",
      "quando minha carga chega?",
      "minha entrega está atrasada",
      "vocês fazem entrega urgente?"
    ],
    respostas: [
      "Nossos prazos variam conforme origem e destino: capitais e regiões metropolitanas, de 1 a 3 dias úteis; interior, de 3 a 6 dias úteis; regiões Norte e Centro-Oeste, de 5 a 10 dias úteis. A previsão exata da sua carga aparece no rastreio. ⏱️",
      "A previsão de entrega é calculada no momento da cotação e considera a distância e o tipo de carga. Coletas feitas até as 16h entram no fluxo do mesmo dia. Se sua entrega estiver atrasada, me informe o código de rastreio que eu te oriento.",
      "Para envios urgentes, temos a modalidade expressa (quando disponível na rota), que reduz o prazo em até 50%. Quer que eu explique como pedir uma cotação expressa?"
    ]
  },
  {
    id: "cotacao",
    nome: "Cotação de frete",
    palavrasChave: [
      "cotacao", "cotar", "frete", "preco", "valor", "quanto custa", "quanto fica",
      "custa", "custo", "orcamento", "enviar", "envio", "transportar", "simulacao", "simular"
    ],
    exemplos: [
      "quero cotar um frete",
      "quanto custa o frete?",
      "quanto custa enviar uma caixa para São Paulo?",
      "como faço um orçamento de transporte?",
      "qual o valor do frete?",
      "preciso enviar uma mercadoria"
    ],
    respostas: [
      "Para cotar seu frete, preciso de: cidade de origem e de destino, peso e medidas da carga (altura x largura x comprimento) e o valor da nota fiscal. Com esses dados, a cotação sai na hora pelos nossos canais. O preço considera distância, peso cubado e tipo de mercadoria. 🚚",
      "Posso te ajudar com a cotação! O frete é calculado por peso real ou cubado (o maior dos dois), distância e serviços extras, como coleta no local e seguro. Me conte de onde para onde você quer enviar e o que é a carga.",
      "Fazer uma cotação é simples e sem compromisso: informe origem, destino, peso, dimensões e valor da mercadoria. Cargas acima de 500 kg ou regulares (toda semana) podem ter condições especiais — vale falar com nosso time comercial."
    ]
  },
  {
    id: "documentos",
    nome: "Documentos necessários",
    palavrasChave: [
      "documento", "documentos", "nota fiscal", "nf", "nfe", "ct-e", "cte",
      "conhecimento de transporte", "documentacao", "precisa de nota",
      "declaracao de conteudo", "fiscal"
    ],
    exemplos: [
      "quais documentos preciso para enviar?",
      "preciso de nota fiscal para transportar?",
      "o que é o CT-e?",
      "posso enviar sem nota fiscal?",
      "qual a documentação da carga?"
    ],
    respostas: [
      "Para transportar, você precisa da Nota Fiscal Eletrônica (NF-e) da mercadoria. A partir dela, nós emitimos o CT-e (Conhecimento de Transporte Eletrônico), que é o documento fiscal do transporte e acompanha a carga durante todo o trajeto. 📄",
      "Documentos básicos: NF-e da mercadoria e, para remetentes não contribuintes, pode ser aceita a declaração de conteúdo, conforme a legislação do estado. Produtos controlados (químicos, medicamentos etc.) exigem licenças específicas — me diga o que você vai enviar que eu confirmo.",
      "Resumo rápido: quem vende emite a nota fiscal; a transportadora emite o CT-e e, quando necessário, o MDF-e (manifesto da viagem). Sem a documentação fiscal, a carga pode ser retida em postos de fiscalização, então vale conferir tudo antes da coleta."
    ]
  },
  {
    id: "horarios",
    nome: "Horários de atendimento",
    palavrasChave: [
      "horario", "horarios", "atendimento", "funcionamento", "abre", "fecha",
      "que horas", "sabado", "domingo", "feriado", "coleta ate"
    ],
    exemplos: [
      "qual o horário de atendimento?",
      "vocês atendem no sábado?",
      "até que horas fazem coleta?",
      "funcionam no feriado?",
      "que horas abre a transportadora?"
    ],
    respostas: [
      "Nosso atendimento humano funciona de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Coletas podem ser agendadas até as 16h para o mesmo dia. Eu, o atendente virtual, fico disponível 24h todos os dias. 🕗",
      "Horários: filiais abertas de segunda a sexta, das 8h às 18h; sábado, das 8h às 12h. Domingos e feriados não há coleta nem entrega, mas o rastreio continua atualizando normalmente.",
      "Você pode falar com a gente nos dias úteis das 8h às 18h. Fora desse horário, deixe sua mensagem por aqui que ela fica registrada para o primeiro horário de atendimento."
    ]
  },
  {
    id: "regioes",
    nome: "Áreas e regiões atendidas",
    palavrasChave: [
      "regiao", "regioes", "area", "areas", "atende", "atendem", "entregam",
      "cobertura", "cidade", "minha cidade", "estado", "entrega ai",
      "chega em", "interior", "outro estado", "voces entregam"
    ],
    exemplos: [
      "vocês atendem minha cidade?",
      "quais regiões vocês atendem?",
      "entregam no interior?",
      "fazem entregas para outro estado?",
      "qual a área de cobertura?"
    ],
    respostas: [
      "Atendemos todo o Brasil: capitais e regiões metropolitanas com rede própria e o interior por meio de parceiros regionais. As regiões Sul, Sudeste e Centro-Oeste têm os menores prazos; Norte e Nordeste podem levar alguns dias a mais. Me diga a cidade de destino que eu confirmo a cobertura. 🗺️",
      "Nossa cobertura é nacional. Para cargas fracionadas (LTL), atendemos mais de 4.000 municípios; para lotação (carga fechada), coletamos e entregamos em qualquer cidade com acesso rodoviário.",
      "Atendemos envios entre todas as regiões do país. Algumas localidades rurais ou de difícil acesso são atendidas com prazo estendido ou entrega na filial mais próxima — informe o CEP de destino para eu verificar."
    ]
  },
  {
    id: "pagamento",
    nome: "Formas de pagamento",
    palavrasChave: [
      "pagamento", "pagar", "pix", "cartao", "boleto", "faturado", "faturamento",
      "parcelar", "parcela", "a vista", "prazo de pagamento", "formas de pagamento"
    ],
    exemplos: [
      "quais as formas de pagamento?",
      "posso pagar com pix?",
      "vocês parcelam o frete?",
      "aceitam boleto?",
      "empresa pode pagar faturado?"
    ],
    respostas: [
      "Aceitamos Pix, cartão de crédito (em até 3x para valores acima de R$ 300) e boleto bancário. O pagamento pode ser feito pelo remetente na origem ou pelo destinatário na entrega, como você preferir. 💳",
      "Para clientes empresariais com envios frequentes, oferecemos faturamento quinzenal ou mensal, após análise de cadastro. Para envios avulsos, o pagamento é antecipado via Pix, cartão ou boleto.",
      "Formas de pagamento: Pix (confirmação imediata), cartão de crédito/débito e boleto (a coleta é liberada após a compensação, em 1 a 2 dias úteis). Guarde o comprovante — ele é vinculado ao seu CT-e."
    ]
  },
  {
    id: "avaria",
    nome: "Avaria e reclamação",
    palavrasChave: [
      "avaria", "avariado", "quebrado", "danificado", "dano", "extravio",
      "extraviada", "perdida", "sumiu", "reclamacao", "reclamar", "problema",
      "ressarcimento", "indenizacao", "seguro", "faltando", "violada"
    ],
    exemplos: [
      "minha carga chegou quebrada",
      "a encomenda foi extraviada",
      "quero fazer uma reclamação",
      "chegou faltando um volume",
      "como peço ressarcimento por avaria?"
    ],
    respostas: [
      "Sinto muito por isso. 😟 Para abrir a ocorrência de avaria ou extravio: 1) fotografe a embalagem e o produto antes de descartar qualquer item; 2) anote a ressalva no canhoto de entrega, se ainda estiver com o entregador; 3) informe o número do CT-e. O prazo de análise é de até 5 dias úteis e o ressarcimento segue o valor declarado em nota, quando contratado o seguro.",
      "Vamos resolver. Registre a reclamação informando o código de rastreio/CT-e, seu telefone e fotos do dano. Nossa equipe de ocorrências retorna em até 1 dia útil. Se a carga ainda não foi entregue e parece extraviada, após 48h sem movimentação já podemos abrir a busca interna.",
      "Para avarias, é importante não recusar a mercadoria sem registrar a ressalva por escrito na entrega — isso agiliza muito a indenização. Me informe o número do CT-e que eu te passo o canal direto de ocorrências, ou digite 'falar com humano' para atendimento prioritário."
    ]
  },
  {
    id: "humano",
    nome: "Falar com humano",
    palavrasChave: [
      "humano", "atendente", "pessoa", "operador", "falar com alguem",
      "telefone", "ligar", "whatsapp", "email", "contato", "suporte", "ajuda de verdade"
    ],
    exemplos: [
      "quero falar com um humano",
      "me passa para um atendente",
      "qual o telefone de vocês?",
      "preciso falar com uma pessoa",
      "tem WhatsApp de atendimento?"
    ],
    respostas: [
      "Claro! Você pode falar com nossa equipe humana de segunda a sexta, das 8h às 18h, e sábado, das 8h às 12h, pelo telefone 0800 000 0000 ou pelo WhatsApp (00) 90000-0000. Fora do horário, deixe sua mensagem aqui que ela fica registrada. 📞 (Números fictícios — projeto de portfólio.)",
      "Sem problema! Um atendente humano pode te ajudar pelos canais: telefone 0800 000 0000, WhatsApp (00) 90000-0000 ou e-mail atendimento@translog.exemplo. Informe o número do CT-e para agilizar. (Contatos fictícios, apenas para demonstração.)",
      "Vou te passar para o atendimento humano: ligue 0800 000 0000 ou chame no WhatsApp (00) 90000-0000, de segunda a sexta, das 8h às 18h. Se preferir, descreva seu caso aqui que eu registro a solicitação. (Números de demonstração.)"
    ]
  },
  {
    id: "agradecimento",
    nome: "Agradecimento",
    palavrasChave: ["obrigado", "obrigada", "valeu", "agradeco", "muito obrigado", "show", "perfeito"],
    exemplos: ["obrigado", "muito obrigada pela ajuda", "valeu!", "perfeito, obrigado"],
    respostas: [
      "Por nada! 😊 Foi um prazer ajudar. Se precisar de mais alguma coisa sobre sua carga ou um novo envio, é só chamar.",
      "Imagina! Estou aqui sempre que precisar. Boa entrega! 🚚",
      "Obrigado você pelo contato! Qualquer dúvida sobre rastreio, prazos ou frete, volte aqui."
    ]
  },
  {
    id: "despedida",
    nome: "Despedida",
    palavrasChave: ["tchau", "ate logo", "ate mais", "fui", "encerrar", "sair", "adeus"],
    exemplos: ["tchau", "até logo", "era só isso, tchau"],
    respostas: [
      "Até logo! 👋 Obrigado pelo contato e boa sorte com sua entrega.",
      "Tchau! Se precisar, é só voltar — fico por aqui 24h. 😊"
    ]
  }
];

/* Tópicos exibidos como sugestões clicáveis e na mensagem de fallback. */
const TOPICOS_SUGERIDOS = [
  { intencao: "rastreio", rotulo: "📦 Rastrear carga", pergunta: "Como rastreio minha carga?" },
  { intencao: "prazos", rotulo: "⏱️ Prazos de entrega", pergunta: "Qual o prazo de entrega?" },
  { intencao: "cotacao", rotulo: "🚚 Cotação de frete", pergunta: "Quero cotar um frete" },
  { intencao: "documentos", rotulo: "📄 Documentos", pergunta: "Quais documentos preciso para enviar?" },
  { intencao: "pagamento", rotulo: "💳 Pagamento", pergunta: "Quais as formas de pagamento?" },
  { intencao: "humano", rotulo: "📞 Falar com humano", pergunta: "Quero falar com um atendente humano" }
];

/* Exporta para testes em Node sem quebrar o uso no navegador. */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { BASE_CONHECIMENTO, TOPICOS_SUGERIDOS };
}
