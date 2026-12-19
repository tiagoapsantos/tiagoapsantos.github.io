---
locale: en
kind: Proof of Concept · Product & AI
title: Growth Lab
caseStudy: true
translationKey: ai-growth-studio
demoUrl: https://tiagoapsantos.github.io/ai-growth-studio/
sourceUrl: https://github.com/tiagoapsantos/ai-growth-studio
description: "Interactive Proof of Concept combining editorial design, conversion-driven marketing, an ROI calculator, and AI diagnostics in one place."
tags: ["Editorial Design", "Marketing", "UX", "AI", "Proof of Concept"]
stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "GitHub Pages"]
images:
  - src: /images/projects/ai-growth-studio/hero.png
    width: 1440
    height: 900
    alt: "Dynamic Hero of AI Growth & Conversion Studio with visitor profile switcher and efficiency metric."
  - src: /images/projects/ai-growth-studio/diagnostic.png
    width: 1440
    height: 900
    alt: "AI Diagnostic Assistant showing recommended action plan and A/B headline suggestions."
---

## Summary

**Problem:** most portfolios only showcase static pages without demonstrating business impact, conversion strategy, or operational efficiency.

**Solution:** built an interactive Proof of Concept with an editorial aesthetic that adapts copy to the visitor's profile (*Recruiter*, *Founder*, or *Client*), calculates ROI in real time, and generates A/B headline diagnostics.

**Result:** lightweight app (~75 kB gzip), safe for static hosting, and ready to demonstrate technical and commercial value in under 30 seconds.

## Decisions and review

- **What I ruled out:** long static contact forms and one-size-fits-all copy for every visitor.
- **Trade-off:** transparent client-side simulation instead of a backend, keeping the focus on funnel clarity and ROI math.
- **Human review:** generated A/B variants and diagnostics act as an editable starting point, never auto-published.
