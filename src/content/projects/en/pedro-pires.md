---
locale: en
kind: Professional website · Published
title: Pedro Pires — Illustration and Design
caseStudy: true
translationKey: pedro-pires
demoUrl: https://tiagoapsantos.github.io/pedro-pires-portfolio/
sourceUrl: https://github.com/tiagoapsantos/pedro-pires-portfolio
description: "Bilingual website for illustrator Pedro Pires: 81 illustrations, category filters and a Dark Graphic Novel identity. Development and deployment assisted by AI tools; illustrations by Pedro Pires."
tags: [Astro, TypeScript, CSS, WebP, GitHub Pages]
images:
  - src: /images/projects/pedro-pires/home.webp
    width: 1425
    height: 904
    alt: "Pedro Pires homepage with navigation and a banner of five vertical illustrated strips on a charcoal background."
  - src: /images/projects/pedro-pires/gallery.webp
    width: 1425
    height: 918
    alt: "Pedro Pires gallery with category filters and two comic illustrations."
  - src: /images/projects/pedro-pires/mobile.webp
    width: 375
    height: 4480
    alt: "Published mobile Homepage with bilingual navigation, a banner of five illustrated strips, selected works and contact."
---

## Context and objective

I developed a professional website to present illustrator **Pedro Pires’s** work. To put the images first, the solution combines a filterable gallery and enlarged viewing with simple navigation and Portuguese and English versions.

## Authorship and responsibilities

**Pedro Pires is the author of the illustrations.** My work covered website development, interface implementation, gallery organisation, resource optimisation and deployment, with assistance from AI tools. The illustrations are not my work.

## Interface and visitor journey

The Dark Graphic Novel identity combines a dark background with Bebas Neue and Space Grotesk. The Homepage opens with a banner of five illustrated strips, each linking to its gallery category, followed by an introduction, a selection of images and an invitation to get in touch. The gallery contains **81 works**, with category filters and enlarged viewing at the original proportions.

Visitors can switch PT/EN while staying on the equivalent page, select a category and use arrow keys to browse enlarged illustrations. Escape closes the viewer and restores focus to the original image. The layout adapts to desktop, tablet and mobile.

## Implementation and deployment

Astro generates the static pages, with TypeScript for behaviour and CSS for presentation and responsiveness. Images are optimised as WebP. Local fonts, lazy loading and explicit image dimensions help control loading.

GitHub Pages deployment is automated through GitHub Actions, with dependency installation, tests, TypeScript checks, build and a public-resource audit. Private original artwork files are excluded from publication.

## Validation and limitations

Category filtering, enlarged viewing, keyboard navigation, PT/EN page pairing and layouts down to 320 px were reviewed. Technical review does not replace user testing or a full accessibility audit.

This study documents the implementation and published website. It makes no claims about commercial results, visitor metrics or testimonials. The following screenshots were captured from the real public website; they are not mockups or generated images.
