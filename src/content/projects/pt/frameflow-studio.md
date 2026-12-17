---
locale: pt
kind: Protótipo local · Projeto próprio
title: FrameFlow Studio
translationKey: frameflow-studio
caseStudy: true
sourceUrl: https://github.com/tiagoapsantos/frameflow-studio
description: "Ferramenta para animar imagens estáticas e exportar vídeo, com editor visual, keyframes e timeline. Protótipo local, concebido por mim e implementado com Claude Code."
tags: [React, TypeScript, Remotion, Konva, IndexedDB]
video:
  src: /videos/amolador-video.mp4
  poster: /images/projects/amolador-video-vertical.webp
  title: Exemplo exportado no FrameFlow Studio — vídeo vertical de apresentação do livro fictício O Último Amolador (15 s, sem áudio).
  width: 1080
  height: 1920
images:
  - src: /images/projects/frameflow-editor.webp
    width: 1459
    height: 1225
    alt: Interface local do FrameFlow Studio com biblioteca, composição demonstrativa e controlos do editor visual.
  - src: /images/projects/frameflow-timeline.webp
    width: 1423
    height: 1208
    alt: Timeline da composição demonstrativa com camadas, propriedades e marcadores de keyframes.
---

## Contexto e objetivo

O FrameFlow Studio é um projeto pessoal de demonstração para portefólio que explora a criação de animações 2D a partir de imagens estáticas. Não é um produto comercial e não existe uma demonstração web pública da aplicação. O código-fonte está disponível no GitHub. O vídeo acima é um exemplo exportado com a ferramenta: o trailer de 15 s do livro fictício *O Último Amolador*, com ilustrações geradas com IA.

## Funcionalidades

O protótipo permite importar PNG e WebP, posicionar camadas num editor visual, definir keyframes e controlar tempos numa timeline. Inclui pré-visualização Remotion, referências visuais, biblioteca de projetos local e backups portáteis. A exportação MP4 é executada localmente.

## Decisões técnicas

React, TypeScript e Konva suportam a interface; o motor de animação baseado em JSON é partilhado pelo Player e pelo renderizador Remotion. O IndexedDB guarda os projetos e as imagens no navegador. Os backups mantêm as referências visuais separadas dos assets do vídeo.

## Limitações

Não existe instalador Windows. A exportação depende do servidor de desenvolvimento local e de um navegador compatível; o armazenamento depende do perfil do navegador. A edição individual de elementos dentro de grupos e o áudio ainda não estão disponíveis. As dependências mantêm as suas próprias condições de licenciamento.
