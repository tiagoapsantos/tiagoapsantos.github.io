---
locale: en
kind: Workflow · Own project
title: Repositioning this portfolio with AI
translationKey: ai-repositioning
caseStudy: true
sourceUrl: https://github.com/tiagoapsantos/tiagoapsantos.github.io
description: "How I repositioned this website and my CV with Claude Code: from a brief I wrote to published pages, with rules, review at every step and automatic checks."
tags: ["AI workflows", "Copywriting", "Design", "Claude Code"]
stack: ["Astro", "TypeScript", "Playwright", "Sharp"]
images:
  - src: /images/projects/metodo-home.webp
    width: 1600
    height: 1160
    alt: The portfolio home page after the repositioning, with the title “Uso IA para fazer mais, em menos tempo.”
  - src: /images/projects/metodo-servicos.webp
    width: 1600
    height: 1160
    alt: The “What I can do” and “How I work” sections of the home page, linking to the projects that back them up.
---

## In short

**Problem:** the website and CV presented me as a developer, when what I do best is use AI to speed up design, content and marketing work.

**Workflow:** I wrote a brief with the copy, the rules and the limits. Claude Code proposed a plan, I approved it, it implemented it, and every change went through automatic checks and my own review before publishing.

**Result:** a repositioned bilingual website and CV, share images for every case study and CV versions for different applications.

## The brief

I started by writing down what I wanted to change and what had to stay: the visual identity stays, Portuguese and English always move together, demos stay labelled as demos and nothing goes live without my approval. I wrote the main copy; Claude Code translated it into English and showed me the translations before applying them.

## Workflow rules

- Always work on a separate branch, never directly on the live version.
- A short plan first, then execution.
- No invented results, clients or numbers.
- Every change ends with a build, a type check, an automatic site checker and browser tests on desktop, tablet and mobile.

## Iterations

It didn't land on the first try. I changed the home page title after seeing alternatives, removed an exact number of years of experience and rewrote the site around one idea: workflows that keep work flowing. Each round was quick because the process was already set: I decided, AI executed, the checks confirmed.

## What is now automated

The CV is generated from a single text file, in Portuguese and English, and the script confirms it fits on one page. Share images for each case study are created from the screenshots. The site checker confirms translations, links and images on every publish.

## Limitations

This study describes the process used on my own website. It shows no visitor metrics or application results.
