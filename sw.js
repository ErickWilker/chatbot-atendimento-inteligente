"use strict";

/*
 * sw.js — Service Worker do Chatbot Atendimento Inteligente.
 * Guarda todos os arquivos do app em cache na primeira visita,
 * para o PWA abrir e funcionar 100% offline depois disso.
 */

const NOME_CACHE = "chatbot-atendimento-v1";

const ARQUIVOS_DO_APP = [
  "./",
  "index.html",
  "style.css",
  "app.js",
  "conhecimento.js",
  "manifest.json",
  "icon-192.png",
  "icon-512.png"
];

// Instalação: baixa e guarda todos os arquivos do app.
self.addEventListener("install", function (evento) {
  evento.waitUntil(
    caches
      .open(NOME_CACHE)
      .then(function (cache) {
        return cache.addAll(ARQUIVOS_DO_APP);
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});

// Ativação: apaga caches de versões antigas.
self.addEventListener("activate", function (evento) {
  evento.waitUntil(
    caches
      .keys()
      .then(function (nomes) {
        return Promise.all(
          nomes
            .filter(function (nome) {
              return nome !== NOME_CACHE;
            })
            .map(function (nome) {
              return caches.delete(nome);
            })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

// Busca: responde do cache primeiro (offline); se não houver,
// tenta a rede e guarda uma cópia nova no cache.
self.addEventListener("fetch", function (evento) {
  if (evento.request.method !== "GET") return;

  evento.respondWith(
    caches.match(evento.request, { ignoreSearch: true }).then(function (emCache) {
      if (emCache) return emCache;
      return fetch(evento.request).then(function (resposta) {
        const copia = resposta.clone();
        caches.open(NOME_CACHE).then(function (cache) {
          cache.put(evento.request, copia);
        });
        return resposta;
      });
    })
  );
});
