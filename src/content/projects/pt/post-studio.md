---
locale: pt
kind: Prova de Conceito · Design & Social Media
title: Post Studio
caseStudy: true
translationKey: post-studio
demoUrl: https://tiagoapsantos.github.io/post-studio/
sourceUrl: https://github.com/tiagoapsantos/post-studio
description: "Criador visual de peças para redes sociais com formatos Instagram, LinkedIn e Story, 3 paletas editoriais, modelos de copy e exportação de legenda."
tags: ["Design Gráfico", "Social Media", "UX", "Copywriting", "Prova de Conceito"]
stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "GitHub Pages"]
images:
  - src: /images/projects/post-studio/instagram.png
    width: 1440
    height: 900
    alt: "Post Studio com pré-visualização em Carrossel Instagram 4:5 e paleta Editorial Quente."
  - src: /images/projects/post-studio/linkedin.png
    width: 1440
    height: 900
    alt: "Post Studio com pré-visualização em Post LinkedIn 16:9 e paleta Estúdio Escuro."
---

## Em resumo

**Problema:** equipas de marketing e design perdem tempo a adaptar o mesmo conteúdo manualmente para diferentes formatos e paletas de redes sociais.

**Solução:** criei um estúdio visual leve no browser onde o utilizador escolhe o formato (*Instagram 4:5*, *LinkedIn 16:9*, *Story 9:16*), aplica uma paleta editorial, edita o texto em tempo real e copia a legenda com hashtags num clique.

**Resultado:** ferramenta rápida (~72 kB gzip), consistente e pronta para acelerar a produção diária de conteúdos.

## Decisões e revisão

- **O que descartei:** um editor complexo com dezenas de controlos soltos que quebram a consistência da marca.
- **Trade-off:** 3 paletas editoriais e 3 formatos fixos para garantir contraste legível e hierarquia visual em qualquer ecrã.
- **Controlo humano:** o utilizador ajusta título, texto, CTA e revê a legenda completa antes de copiar para as redes sociais.
