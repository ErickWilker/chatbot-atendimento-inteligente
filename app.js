"use strict";

/*
 * app.js — Motor de intenções e interface do Chatbot de Atendimento Inteligente.
 *
 * Sem nenhuma dependência externa: a "inteligência" é correspondência
 * aproximada local (normalização + pontuação por palavras-chave e por
 * similaridade com frases de exemplo), tudo rodando no aparelho do usuário.
 */

/* ------------------------------------------------------------------ */
/* Motor de intenções (funções puras, testáveis)                       */
/* ------------------------------------------------------------------ */

/** Normaliza um texto: minúsculas, sem acentos e sem pontuação. */
function normalizar(texto) {
  return String(texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove os acentos (marcas combinantes)
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Divide um texto normalizado em palavras. */
function palavrasDe(textoNormalizado) {
  return textoNormalizado ? textoNormalizado.split(" ") : [];
}

/** Similaridade de Jaccard entre dois conjuntos de palavras (0 a 1). */
function similaridadeJaccard(palavrasA, palavrasB) {
  const conjuntoA = new Set(palavrasA);
  const conjuntoB = new Set(palavrasB);
  if (conjuntoA.size === 0 || conjuntoB.size === 0) return 0;
  let intersecao = 0;
  conjuntoA.forEach(function (palavra) {
    if (conjuntoB.has(palavra)) intersecao += 1;
  });
  const uniao = conjuntoA.size + conjuntoB.size - intersecao;
  return uniao === 0 ? 0 : intersecao / uniao;
}

const LIMIAR_CONFIANCA = 0.22; // abaixo disso, cai no fallback
const BONUS_EXEMPLO = 0.35;    // peso da similaridade com frases de exemplo

/**
 * Pontua uma intenção para a mensagem já normalizada.
 * Combina: (1) fração de palavras-chave presentes e
 *          (2) bônus pela maior similaridade com os exemplos da intenção.
 */
function pontuarIntencao(mensagemNormalizada, palavrasMensagem, intencao) {
  if (!mensagemNormalizada) return 0;

  let acertos = 0;
  let fraseExata = false;
  intencao.palavrasChave.forEach(function (chave) {
    const chaveNormalizada = normalizar(chave);
    if (!chaveNormalizada) return;
    if (chaveNormalizada.indexOf(" ") >= 0) {
      if (mensagemNormalizada.indexOf(chaveNormalizada) >= 0) {
        acertos += 1;
        fraseExata = true;
      }
    } else if (palavrasMensagem.indexOf(chaveNormalizada) >= 0) {
      acertos += 1;
    }
  });

  const pontuacaoChaves =
    intencao.palavrasChave.length > 0 ? acertos / intencao.palavrasChave.length : 0;

  let melhorExemplo = 0;
  intencao.exemplos.forEach(function (exemplo) {
    const similaridade = similaridadeJaccard(
      palavrasMensagem,
      palavrasDe(normalizar(exemplo))
    );
    if (similaridade > melhorExemplo) melhorExemplo = similaridade;
  });

  let total = pontuacaoChaves + melhorExemplo * BONUS_EXEMPLO;
  if (fraseExata) total += 0.15;
  if (total > 1) total = 1;
  return total;
}

/**
 * Identifica a melhor intenção para a mensagem do usuário.
 * Retorna { intencao, pontuacao } ou null quando nada passa do limiar.
 */
function identificarIntencao(mensagem, base) {
  const baseUsada = base || (typeof BASE_CONHECIMENTO !== "undefined" ? BASE_CONHECIMENTO : []);
  const mensagemNormalizada = normalizar(mensagem);
  const palavrasMensagem = palavrasDe(mensagemNormalizada);

  let melhor = null;
  let melhorPontuacao = 0;
  baseUsada.forEach(function (intencao) {
    const pontuacao = pontuarIntencao(mensagemNormalizada, palavrasMensagem, intencao);
    if (pontuacao > melhorPontuacao) {
      melhorPontuacao = pontuacao;
      melhor = intencao;
    }
  });

  if (!melhor || melhorPontuacao < LIMIAR_CONFIANCA) return null;
  return { intencao: melhor, pontuacao: melhorPontuacao };
}

/** Sorteia uma resposta entre as variações da intenção. */
function escolherResposta(intencao, aleatorio) {
  const sortear = typeof aleatorio === "function" ? aleatorio : Math.random;
  const indice = Math.floor(sortear() * intencao.respostas.length);
  return intencao.respostas[Math.min(indice, intencao.respostas.length - 1)];
}

const TEXTO_FALLBACK =
  "Hmm, ainda não sei responder isso. 🤔 Mas sou bom nestes assuntos:\n" +
  "• Rastreio de carga\n" +
  "• Prazos de entrega\n" +
  "• Cotação de frete\n" +
  "• Documentos necessários (CT-e, nota fiscal)\n" +
  "• Horários de atendimento\n" +
  "• Áreas/regiões atendidas\n" +
  "• Formas de pagamento\n" +
  "• Avaria ou reclamação\n" +
  "• Falar com um humano\n" +
  "Tente reformular a pergunta ou toque em um dos tópicos abaixo.";

/** Responde a uma mensagem: resposta da intenção ou fallback educado. */
function responder(mensagem) {
  const resultado = identificarIntencao(mensagem);
  if (!resultado) return TEXTO_FALLBACK;
  return escolherResposta(resultado.intencao);
}

/* Exporta o motor para testes em Node sem quebrar o navegador. */
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    normalizar,
    similaridadeJaccard,
    pontuarIntencao,
    identificarIntencao,
    escolherResposta,
    responder,
    LIMIAR_CONFIANCA,
    TEXTO_FALLBACK
  };
}

/* ------------------------------------------------------------------ */
/* Interface do chat (só roda no navegador)                            */
/* ------------------------------------------------------------------ */

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    const areaMensagens = document.getElementById("mensagens");
    const formulario = document.getElementById("form-envio");
    const campoTexto = document.getElementById("campo-texto");
    const sugestoes = document.getElementById("sugestoes");

    function rolarParaFim() {
      areaMensagens.scrollTop = areaMensagens.scrollHeight;
    }

    function adicionarBolha(texto, autor) {
      const bolha = document.createElement("div");
      bolha.className = "bolha bolha-" + autor;
      // Preserva quebras de linha (usadas no fallback) sem aceitar HTML.
      texto.split("\n").forEach(function (linha, indice) {
        if (indice > 0) bolha.appendChild(document.createElement("br"));
        bolha.appendChild(document.createTextNode(linha));
      });
      const hora = document.createElement("span");
      hora.className = "hora";
      hora.textContent = new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit"
      });
      bolha.appendChild(hora);
      areaMensagens.appendChild(bolha);
      rolarParaFim();
      return bolha;
    }

    function mostrarDigitando() {
      const indicador = document.createElement("div");
      indicador.className = "bolha bolha-bot digitando";
      indicador.setAttribute("aria-label", "Atendente digitando");
      indicador.innerHTML = "<span></span><span></span><span></span>";
      areaMensagens.appendChild(indicador);
      rolarParaFim();
      return indicador;
    }

    function responderComAtraso(mensagemUsuario) {
      const indicador = mostrarDigitando();
      const atraso = 700 + Math.random() * 800; // simula o tempo de digitação
      setTimeout(function () {
        indicador.remove();
        adicionarBolha(responder(mensagemUsuario), "bot");
      }, atraso);
    }

    function enviarMensagem(texto) {
      const mensagem = String(texto || "").trim();
      if (!mensagem) return;
      adicionarBolha(mensagem, "usuario");
      campoTexto.value = "";
      campoTexto.focus();
      responderComAtraso(mensagem);
    }

    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault(); // Enter e botão enviar passam por aqui
      enviarMensagem(campoTexto.value);
    });

    // Botões de sugestão: um toque e a pergunta já é enviada.
    if (typeof TOPICOS_SUGERIDOS !== "undefined") {
      TOPICOS_SUGERIDOS.forEach(function (topico) {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "chip";
        botao.textContent = topico.rotulo;
        botao.addEventListener("click", function () {
          enviarMensagem(topico.pergunta);
        });
        sugestoes.appendChild(botao);
      });
    }

    // Mensagem de boas-vindas ao abrir o app.
    const indicadorInicial = mostrarDigitando();
    setTimeout(function () {
      indicadorInicial.remove();
      adicionarBolha(
        "Olá! Eu sou a Lia, atendente virtual da TransLog 🚚\n" +
          "Posso ajudar com rastreio de carga, prazos de entrega, cotação de frete, documentos, pagamentos e mais.\n" +
          "Digite sua dúvida ou toque em um tópico abaixo para começar.",
        "bot"
      );
    }, 600);

    // Registro do Service Worker (funcionamento offline / instalação como PWA).
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("sw.js").catch(function (erro) {
          console.warn("Service Worker não registrado:", erro);
        });
      });
    }
  });
}
