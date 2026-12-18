---
locale: pt
kind: Prova de Conceito · Design & Produto
title: Krono One · Product Stage
caseStudy: true
translationKey: product-stage
demoUrl: https://tiagoapsantos.github.io/product-stage/
sourceUrl: https://github.com/tiagoapsantos/product-stage
description: "Palco interativo de apresentação de produto em 3D (CSS + scroll reveal), com vista explodida em 4 camadas, troca de acabamentos e controlo rotativo."
tags: ["Design de Produto", "CSS 3D", "Scroll Reveal", "UX", "Prova de Conceito"]
stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "GitHub Pages"]
images:
  - src: /images/projects/product-stage/stage.png
    width: 1440
    height: 900
    alt: "Krono One em acabamento Titânio Escuro no palco 3D interativo."
  - src: /images/projects/product-stage/exploded.png
    width: 1440
    height: 900
    alt: "Vista explodida de 4 camadas em Terracota CNC no modo Edição."
---

## Em resumo

**Problema:** páginas de produto estáticas não transmitem o detalhe visual nem a engenharia de hardware sem recorrer a ficheiros WebGL pesados.

**Solução:** criei um palco interativo a 60 fps em CSS 3D + React, onde o *scroll* separa as 4 camadas do dispositivo em tempo real e o visitante pode mudar acabamentos (*Titânio*, *Areia*, *Terracota*) e rodar o anel de controlo diretamente no ecrã.

**Resultado:** apresentação visual de alto impacto (~75 kB gzip) que equilibra estética editorial e fluidez técnica.
