---
locale: pt
kind: Plataforma web com CMS · Projeto próprio
title: Portal das Confrarias
translationKey: capitulo
caseStudy: true
demoUrl: https://tiagoapsantos.github.io/capitulo-demo/
sourceUrl: https://github.com/tiagoapsantos/capitulo-cms
description: "Plataforma para confrarias gastronómicas e a sua federação, com painel de gestão pensado para utilizadores não técnicos."
tags: ["Produto", "CMS", "Utilizadores não técnicos", "Claude Code"]
stack: ["Next.js", "Payload CMS", "TypeScript", "SQLite"]
video:
  src: /videos/capitulo-painel.webm
  poster: /images/projects/galeria/capitulo-cms-1100.webp
  title: Demonstração do painel do Capítulo — abrir o Início, marcar um evento, publicar e vê-lo no site.
  width: 1280
  height: 800
images:
  - src: /images/projects/capitulo-site.webp
    width: 1600
    height: 1160
    alt: Página inicial da demonstração do Capítulo, com fotografia de uma aldeia de pedra, apresentação da plataforma e os sites das confrarias de exemplo.
  - src: /images/projects/capitulo-cms.webp
    width: 1600
    height: 1160
    alt: Início do painel de gestão com saudação, atalhos para as tarefas mais comuns e lista de alterações recentes.
---

## Em resumo

**Problema:** as confrarias precisam de site e de publicar capítulos, eventos e notícias, mas quem gere não é técnico, e a federação precisa de reunir tudo num só lugar.

**Workflow:** mapeei os perfis (confraria, federação, visitante), defini o que cada um pode editar e desenhei um painel simples. Implementado com Claude Code, com regras de acesso testadas.

**Resultado:** plataforma para várias confrarias, com pesquisa, calendário e painel de gestão.

## Contexto e objetivo

O Capítulo é um projeto pessoal de portefólio: uma plataforma onde cada confraria gastronómica tem o seu próprio site e todas são geridas num só painel. Quem atualiza os sites são dirigentes voluntários, por isso o painel tinha de ser simples. Todas as organizações, produtos e conteúdos mostrados são fictícios; as fotografias vêm do Unsplash.

## Funcionalidades

Cada confraria tem página inicial, notícias, capítulos e eventos com programa, o produto que defende, receitas, galerias, órgãos sociais, documentos e contactos, com cor e emblema próprios. O site da federação junta automaticamente num calendário comum os eventos que as confrarias partilham. O painel tem atalhos para as tarefas mais comuns, rascunhos, botão "Ver no site" e um manual curto.

## Decisões técnicas

Next.js e Payload CMS num só projeto, com o plugin oficial multi-cliente: cada organização é um inquilino e os conteúdos ficam separados. Há quatro perfis (administrador, gestor da federação, gestor de confraria e editor) com regras de acesso verificadas por script. O painel foi traduzido para português de Portugal. O site público não tem formulários nem contas de visitantes, o que reduz os dados pessoais ao mínimo e permite gerar uma versão estática.

## Pesquisa, calendário e partilha

Cada site tem uma página de pesquisa. No servidor, procura nos títulos de notícias, eventos, receitas, galerias e páginas da organização; na demonstração estática, sem servidor, usa um índice do Pagefind criado durante a exportação e filtrado por organização. Os eventos podem ser acrescentados à agenda pessoal (ficheiros .ics, um por evento e um calendário por organização) e têm dados estruturados (schema.org) para os motores de pesquisa. Todas as páginas têm metadados de partilha (Open Graph).

## Segurança e qualidade

Contas bloqueadas durante 15 minutos após 5 tentativas falhadas, envio de ficheiros limitado a imagens (JPEG, PNG, WebP) e PDF até 10 MB (sem SVG), GraphQL desligado e endereço público configurado por variável de ambiente. Um script confirma 16 regras de acesso entre perfis e organizações; outro testa a acessibilidade das páginas principais com o axe (WCAG 2.1 A e AA). Estas verificações correm automaticamente no GitHub Actions a cada alteração.

## Limitações

A demonstração pública é uma versão estática do site (sem o painel de gestão), gerada a partir do projeto; o código-fonte está disponível no GitHub para consulta (todos os direitos reservados). Em desenvolvimento usa SQLite; para produção está prevista a passagem para PostgreSQL num alojamento na União Europeia. A declaração de acessibilidade ainda não foi validada por uma avaliação formal.
