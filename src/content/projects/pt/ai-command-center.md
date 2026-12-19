---
locale: pt
kind: Prova de Conceito · Workspace & IA
title: Workflow Lab
caseStudy: true
translationKey: ai-command-center
demoUrl: https://tiagoapsantos.github.io/ai-command-center/
sourceUrl: https://github.com/tiagoapsantos/ai-command-center
description: "Aplicação estilo workspace com barra de comandos (Cmd+K), comparação Antes vs. Depois e sandbox ao vivo para testar workflows de IA."
tags: ["Workspace", "Cmd+K", "Automação", "UX", "Prova de Conceito"]
stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "GitHub Pages"]
images:
  - src: /images/projects/ai-command-center/command.png
    width: 1440
    height: 900
    alt: "Barra de comandos Cmd+K e grelha Antes vs. Depois do Interactive AI Command Center."
  - src: /images/projects/ai-command-center/sandbox.png
    width: 1440
    height: 900
    alt: "Simulador de Automação ao vivo com etapas executadas e output estruturado."
---

## Em resumo

**Problema:** recrutadores e clientes raramente têm tempo para navegar por dezenas de páginas para perceber o impacto prático de workflows com IA.

**Solução:** criei uma interface estilo *workspace* com barra de comandos (`Cmd+K`) que filtra casos por intenção, mostra comparações diretas *Antes vs. Depois* e permite executar uma automação no próprio ecrã.

**Resultado:** demonstração rápida (~74 kB gzip), sem backend, que prova valor operacional em segundos.

## Decisões e revisão

- **O que descartei:** menus tradicionais por categorias e chamadas a APIs externas que exigiriam chaves no cliente.
- **Trade-off:** lógica determinística no frontend para garantir resposta instantânea, zero custos e segurança em alojamento estático.
- **Controlo humano:** cada output gerado no sandbox inclui botão de cópia para revisão editorial antes de qualquer publicação.
