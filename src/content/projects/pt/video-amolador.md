---
locale: pt
kind: Vídeo · Projeto próprio
title: Vídeo de apresentação — O Último Amolador
translationKey: amolador-video
caseStudy: true
description: "Vídeo de 15 s em 9:16 para um livro ilustrado fictício, com ilustrações em linha clara feitas por camadas e animadas no FrameFlow Studio."
tags: ["Motion design", "Vídeo", "Ilustração", "FrameFlow", "Claude Code"]
stack: ["FrameFlow Studio", "Remotion", "Playwright"]
video:
  src: /videos/amolador-video.mp4
  poster: /images/projects/amolador-video-vertical.webp
  title: Vídeo vertical de apresentação do livro fictício O Último Amolador, 15 segundos, sem áudio.
  width: 1080
  height: 1920
images:
  - src: /images/projects/amolador-video-frames.webp
    width: 1920
    height: 1080
    alt: Três fotogramas do vídeo lado a lado. A câmara desce do céu estrelado, aparece uma pedra de amolar gigante a flutuar sobre a planície e, no fim, o título O Último Amolador surge no céu.
  - src: /images/projects/amolador-video-vertical.webp
    width: 1080
    height: 1920
    alt: Fotograma final do vídeo vertical, com o título no céu, a pedra de amolar a flutuar e o amolador parado na planície a olhar para ela.
---

## Contexto e objetivo

Peça de demonstração feita por iniciativa própria. «O Último Amolador» é um livro fictício: não existe nem foi encomendado. Quis testar um vídeo de apresentação de livro com ilustração e animação feitas de raiz, da ideia ao vídeo final.

## Como foi feito

A cena é uma planície ao fim do dia. Uma pedra de amolar gigante flutua no céu e o amolador, parado, olha para ela. O estilo é linha clara: contorno fino, cor lisa e céus em degradé. Cada elemento é uma camada separada (céu, estrelas, nuvens, terra, pedra, faíscas e personagem), para se animar à parte. A câmara desce do céu estrelado até à planície em parallax, a pedra gira devagar, as faíscas caem como estrelas e, no fim, o título aparece no céu.

Fiz três direções de animação para a mesma cena: cinematográfica, tipografia cinética e colagem em stop-motion. Escolhi a cinematográfica.

## Workflow com IA

As ilustrações foram geradas com IA. O Claude Code desenhou cada camada em SVG a partir das minhas indicações de estilo, composição e cor, e exportou-as em PNG transparente. Um script monta o projeto FrameFlow em português e em inglês. O resultado veio de várias iterações: troquei o estilo de ilustração, tirei o movimento do personagem e subi o texto para o céu, para se ler melhor.

## Limitações

O vídeo não tem áudio. As ilustrações são geradas com IA e o livro é fictício. Só existe no formato vertical 9:16.
