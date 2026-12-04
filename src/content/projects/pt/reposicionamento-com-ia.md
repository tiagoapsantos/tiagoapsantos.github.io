---
locale: pt
kind: Workflow · Projeto próprio
title: Reposicionamento do portfolio com IA
translationKey: ai-repositioning
caseStudy: true
sourceUrl: https://github.com/tiagoapsantos/tiagoapsantos.github.io
description: "Como reposicionei este site e o meu CV com Claude Code: do briefing escrito por mim às páginas publicadas, com regras, revisão em cada etapa e validação automática."
tags: ["Workflows com IA", "Copywriting", "Design", "Claude Code"]
stack: ["Astro", "TypeScript", "Playwright", "Sharp"]
images:
  - src: /images/projects/metodo-home.webp
    width: 1600
    height: 1160
    alt: Página inicial do portfolio depois do reposicionamento, com o título «Uso IA para fazer mais, em menos tempo.»
  - src: /images/projects/metodo-servicos.webp
    width: 1600
    height: 1160
    alt: Secções «O que posso fazer» e «Como trabalho» da página inicial, com ligações para os projetos que servem de prova.
---

## Em resumo

**Problema:** o site e o CV apresentavam-me como programador, quando o que faço melhor é usar IA para agilizar trabalho de design, conteúdo e marketing.

**Workflow:** escrevi um briefing com os textos, as regras e os limites. O Claude Code propôs um plano, eu aprovei, ele implementou, e cada alteração passou por validação automática e pela minha revisão antes de ser publicada.

**Resultado:** site bilingue e CV reposicionados, imagens de partilha para cada estudo de caso e versões do CV para diferentes candidaturas.

## O briefing

Comecei por escrever o que queria mudar e o que não podia mudar: a identidade visual mantém-se, PT e EN andam sempre juntos, as demonstrações continuam assinaladas como tal e nada se publica sem a minha autorização. Os textos principais foram escritos por mim; o Claude Code traduziu para inglês e mostrou as traduções antes de as aplicar.

## As regras do workflow

- Trabalho sempre num branch à parte, nunca diretamente na versão publicada.
- Primeiro um plano curto, depois a execução.
- Nenhum resultado, cliente ou número inventado.
- Cada alteração termina com build, verificação de tipos, um verificador automático do site e testes no browser em desktop, tablet e telemóvel.

## Iterações

O trabalho não saiu à primeira. Troquei o título da página inicial depois de ver alternativas, tirei a referência a um número exato de anos de experiência e reescrevi o site à volta de uma ideia central: workflows que fazem o trabalho fluir. Cada volta foi rápida porque o processo já estava definido: eu decidia, a IA executava, as validações confirmavam.

## O que ficou automatizado

O CV é gerado a partir de um único ficheiro de texto, em PT e EN, e o script confirma que cabe numa página. As imagens de partilha de cada estudo de caso são criadas a partir das capturas. O verificador do site confirma traduções, ligações e imagens em cada publicação.

## Limites

Este estudo descreve o processo usado no meu próprio site. Não apresenta métricas de visitas nem resultados de candidaturas.
