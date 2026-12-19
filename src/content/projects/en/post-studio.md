---
locale: en
kind: Proof of Concept · Design & Social Media
title: Post Studio
caseStudy: true
translationKey: post-studio
demoUrl: https://tiagoapsantos.github.io/post-studio/
sourceUrl: https://github.com/tiagoapsantos/post-studio
description: "Visual social media post creator with Instagram, LinkedIn, and Story formats, 3 editorial palettes, quick copy presets, and one-click caption export."
tags: ["Graphic Design", "Social Media", "UX", "Copywriting", "Proof of Concept"]
stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "GitHub Pages"]
images:
  - src: /images/projects/post-studio/instagram.png
    width: 1440
    height: 900
    alt: "Post Studio previewing an Instagram Carousel 4:5 card with the Warm Editorial palette."
  - src: /images/projects/post-studio/linkedin.png
    width: 1440
    height: 900
    alt: "Post Studio previewing a LinkedIn 16:9 card with the Dark Studio palette."
---

## Summary

**Problem:** marketing and design teams spend too much time manually adapting the same content across different social formats and brand palettes.

**Solution:** built a lightweight browser-based visual studio where users pick a format (*Instagram 4:5*, *LinkedIn 16:9*, *Story 9:16*), switch editorial palettes, edit copy live, and copy the full caption with hashtags in one click.

**Result:** fast (~72 kB gzip), consistent tool ready to speed up daily social content production.

## Decisions and review

- **What I ruled out:** a cluttered editor with dozens of freeform controls that break brand consistency.
- **Trade-off:** 3 curated editorial palettes and 3 fixed formats to guarantee legible contrast and visual hierarchy.
- **Human review:** users edit headline, body, and CTA live and review the full caption before copying to social channels.
