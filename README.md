# Chatbot de Atendimento Inteligente — Logística (PWA)

Aplicativo web instalável (PWA) de atendimento ao cliente para uma transportadora fictícia, a **TransLog**. A atendente virtual **Lia** responde, direto no celular, às dúvidas mais comuns de logística: rastreio de carga, prazos de entrega, cotação de frete, documentos (CT-e e nota fiscal), horários, regiões atendidas, pagamentos e avarias — e encaminha para um humano quando o cliente pede.

Tudo roda **100% no navegador, sem servidor e sem nenhuma API externa**: depois da primeira visita, o app funciona até sem internet.

## O problema que resolve

Transportadoras recebem todos os dias as mesmas perguntas repetidas — "onde está minha carga?", "qual o prazo?", "quanto custa o frete?" — ocupando atendentes humanos com o que um robô resolve em segundos. Este chatbot:

- responde na hora, 24h por dia, às perguntas frequentes;
- reduz a fila do atendimento humano, que fica livre para casos complexos (avarias, reclamações);
- pode ser **instalado na tela inicial do celular** como um app comum, sem loja de aplicativos;
- funciona **offline**, útil para clientes e motoristas em regiões com sinal fraco.

## Tecnologias

- **HTML5, CSS3 e JavaScript puro** — zero dependências, zero build, zero frameworks;
- **PWA**: `manifest.json` + Service Worker (`sw.js`) com cache de todos os arquivos do app;
- **Motor de intenções próprio** em JavaScript: normalização de texto (minúsculas, sem acentos), pontuação por interseção de palavras-chave e similaridade (Jaccard) com frases de exemplo, limiar de confiança e fallback educado;
- **Base de conhecimento separada** (`conhecimento.js`): ensinar um assunto novo ao bot é só adicionar um objeto à lista;
- Interface de chat estilo WhatsApp, **mobile-first**, com bolhas, indicador "digitando...", sugestões tocáveis e envio com Enter.

## Como testar agora

Abra o arquivo `index.html` no navegador — **abrindo o arquivo local já funciona para testar** a conversa. (A instalação como app e o modo offline, que dependem do Service Worker, pedem o app hospedado ou servido, como explicado abaixo.)

## Como instalar no celular

Para instalar, o app precisa estar **hospedado em HTTPS** (por exemplo, no **GitHub Pages**: no repositório, *Settings → Pages → Deploy from a branch*) ou **servido na rede local** (por exemplo, `python3 -m http.server 8000` no computador e acessar pelo IP da rede no celular — nesse caso o navegador pode limitar a instalação, mas a conversa funciona). Com o app aberto no endereço hospedado:

### Android (Chrome)

1. Abra o endereço do app no **Chrome**.
2. Toque no menu **⋮** (três pontinhos).
3. Toque em **"Instalar app"** (ou **"Adicionar à tela inicial"**).
4. Confirme em **Instalar**. O ícone "Chat Logística" aparece na tela inicial e o app abre em tela cheia, como um aplicativo nativo.

### iPhone (Safari)

1. Abra o endereço do app no **Safari**.
2. Toque no botão **Compartilhar** (quadrado com seta para cima).
3. Toque em **"Adicionar à Tela de Início"**.
4. Confirme em **Adicionar**. O app passa a abrir direto da tela inicial.

Depois de instalado, o app **funciona offline**: pode colocar o celular em modo avião e continuar conversando com a Lia.

## Roteiro de demonstração (para recrutadores)

1. **Abra o app e mostre a tela de boas-vindas** — a Lia se apresenta e oferece tópicos tocáveis; toque em **"📦 Rastrear carga"** para ver uma resposta sem digitar nada.
2. **Digite uma pergunta com suas palavras**, por exemplo: `onde está minha encomenda?` — repare no indicador "digitando..." e na resposta sorteada entre variações (pergunte de novo de outro jeito, ex.: `quero rastrear um pedido`, e a resposta muda).
3. **Teste a tolerância a erros e acentos**: digite `qunto custa o frete pra outra cidade?` ou `preciso de nota fiscal?` — o motor normaliza o texto e entende a intenção mesmo sem acento.
4. **Force o fallback**: digite algo fora do assunto, como `qual a previsão do tempo?` — o bot admite que não sabe e lista os tópicos que domina, em vez de inventar uma resposta.
5. **Mostre o PWA**: instale o app na tela inicial (passo a passo acima), ative o **modo avião** e continue a conversa — tudo responde offline, porque o Service Worker guarda os arquivos em cache.

Outras perguntas de exemplo: `qual o prazo de entrega?`, `quais documentos preciso para enviar?`, `vocês atendem no sábado?`, `posso pagar com pix?`, `minha carga chegou quebrada`, `quero falar com um humano`.

## Estrutura de arquivos

```
chatbot-atendimento-inteligente/
├── index.html        # Interface do chat (cabeçalho, mensagens, campo de envio)
├── style.css         # Visual estilo WhatsApp, mobile-first e responsivo
├── app.js            # Motor de intenções + lógica da conversa e registro do PWA
├── conhecimento.js   # Base de conhecimento: intenções, palavras-chave e respostas
├── manifest.json     # Manifesto PWA (nome, cores, ícones, modo standalone)
├── sw.js             # Service Worker: cache de todos os arquivos p/ uso offline
├── icon-192.png      # Ícone do app (192×192)
├── icon-512.png      # Ícone do app (512×512)
└── README.md         # Este arquivo
```

## Como o bot "entende"

Para cada mensagem, o app: (1) normaliza o texto (minúsculas, sem acentos nem pontuação); (2) pontua cada intenção pela fração de palavras-chave presentes, com bônus quando uma frase-chave aparece inteira e pela similaridade com as frases de exemplo da intenção; (3) se a melhor pontuação passa do limiar de confiança, sorteia uma das respostas cadastradas; (4) se não passa, responde com um fallback educado listando os assuntos que conhece.

## Nota honesta

A "inteligência" deste chatbot **não é uma IA generativa nem usa APIs externas**: é **correspondência aproximada local** (palavras-chave + similaridade de frases), executada inteiramente no aparelho do usuário, sem enviar nenhuma mensagem para servidores. Os contatos exibidos na resposta "falar com humano" são fictícios, apenas para demonstração. O projeto foi **desenvolvido com apoio de ferramentas de IA**, com revisão e validação do funcionamento (sintaxe dos scripts, manifesto, service worker e testes das intenções) feitas durante o desenvolvimento.

## Autor

**Erick Wilker** — desenvolvedor júnior com experiência em logística (estoque, frotas e transporte), unindo conhecimento de operação logística ao desenvolvimento de software.
GitHub: [github.com/ErickWilker](https://github.com/ErickWilker)
