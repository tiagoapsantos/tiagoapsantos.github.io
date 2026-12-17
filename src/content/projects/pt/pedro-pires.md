---
locale: pt
kind: Identidade e website · Publicado
title: Pedro Pires — Ilustração e Design
caseStudy: true
translationKey: pedro-pires
demoUrl: https://tiagoapsantos.github.io/pedro-pires-portfolio/
sourceUrl: https://github.com/tiagoapsantos/pedro-pires-portfolio
description: "Identidade visual e website bilingue criados de raiz para o ilustrador Pedro Pires: 81 obras e galeria por categorias. Implementado com Claude Code."
tags: ["Identidade visual", "Web design", "Galeria", "Bilingue", "Claude Code"]
stack: ["Astro", "TypeScript", "CSS", "WebP", "GitHub Pages"]
images:
  - src: /images/projects/pedro-pires/home.webp
    width: 1425
    height: 904
    alt: "Homepage de Pedro Pires com navegação e banner de cinco tiras verticais ilustradas sobre fundo carvão."
  - src: /images/projects/pedro-pires/gallery.webp
    width: 1425
    height: 918
    alt: "Galeria de Pedro Pires com filtros por categoria e duas ilustrações de banda desenhada."
  - src: /images/projects/pedro-pires/mobile.webp
    width: 375
    height: 4480
    alt: "Homepage publicada em mobile, com navegação bilingue, banner de cinco tiras ilustradas, selecção de obras e contacto."
---

## Em resumo

**Problema:** um ilustrador com 81 trabalhos e nenhuma montra organizada para os mostrar a clientes e editoras.

**Workflow:** criei de raiz a identidade visual ("Dark Graphic Novel"), a arquitetura do site e as categorias. Implementei com Claude Code e revi cada página e imagem.

**Resultado:** site bilingue publicado, com galeria por categorias, visualização ampliada e imagens otimizadas.

## Contexto e objetivo

Criei a identidade visual e o website profissional para apresentar o trabalho do ilustrador **Pedro Pires**. Para dar prioridade às imagens, a solução combina uma galeria filtrável e visualização ampliada com navegação simples e versões em português e inglês.

## Autoria e responsabilidades

**Pedro Pires é o autor das ilustrações.** Criei de raiz a identidade visual e o website: conceito, design, organização da galeria, implementação com Claude Code e publicação. As ilustrações não são da minha autoria.

## Interface e percurso

A identidade Dark Graphic Novel combina fundo escuro e tipografia Bebas Neue e Space Grotesk. A Homepage abre com um banner de cinco tiras ilustradas, cada uma ligada à sua categoria na galeria, seguido de uma apresentação, uma seleção de imagens e um convite ao contacto. A galeria reúne **81 obras**, com filtros por categoria e visualização ampliada nas proporções originais.

O visitante pode alternar PT/EN mantendo a página, seleccionar uma categoria e navegar nas ilustrações ampliadas com as setas do teclado. Escape fecha a visualização e o foco regressa à imagem de origem. O layout adapta-se a desktop, tablet e mobile.

## Implementação e publicação

Astro gera as páginas estáticas, com TypeScript para a lógica e CSS para apresentação e responsividade. As imagens são otimizadas em WebP. Fontes locais, carregamento diferido e dimensões explícitas ajudam a controlar o carregamento.

A publicação no GitHub Pages é automatizada por GitHub Actions, com instalação de dependências, testes, verificação de TypeScript, build e auditoria dos recursos públicos. Os ficheiros originais privados não entram na publicação.

## Validação e limites

Foram verificados o comportamento dos filtros, a visualização ampliada, navegação por teclado, correspondência PT/EN e layouts até 320 px. A revisão técnica não equivale a testes com utilizadores ou a uma auditoria integral de acessibilidade.

Este estudo documenta a implementação e o website publicado. Não apresenta resultados comerciais, métricas de visitantes ou testemunhos. As capturas seguintes são reais e foram obtidas no website público; não são mockups nem imagens geradas.

## Como decido e revejo

- **O que estava a travar:** transformar ilustrações e notas soltas numa presença online coesa e fácil de manter.
- **O que acelerei com IA:** estruturação do código em Astro, variantes responsivas de imagem e verificações automáticas de build.
- **O que validei manualmente:** fidelidade à identidade visual, seleção das obras com o ilustrador, ritmo de leitura e testes em desktop e mobile.
