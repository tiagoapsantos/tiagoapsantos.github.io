---
locale: en
kind: Proof of Concept · Workspace & AI
title: Workflow Lab
caseStudy: true
translationKey: ai-command-center
demoUrl: https://tiagoapsantos.github.io/ai-command-center/
sourceUrl: https://github.com/tiagoapsantos/ai-command-center
description: "Workspace-style app with a Cmd+K command bar, Before vs. After impact cards, and a live sandbox to run AI workflows."
tags: ["Workspace", "Cmd+K", "Automation", "UX", "Proof of Concept"]
stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "GitHub Pages"]
images:
  - src: /images/projects/ai-command-center/command.png
    width: 1440
    height: 900
    alt: "Cmd+K command bar and Before vs. After grid in Interactive AI Command Center."
  - src: /images/projects/ai-command-center/sandbox.png
    width: 1440
    height: 900
    alt: "Live Automation Sandbox showing executed steps and structured output."
---

## Summary

**Problem:** recruiters and clients rarely have time to click through dozens of pages to see the practical impact of AI workflows.

**Solution:** built a workspace-style interface with a `Cmd+K` command bar that filters cases by intent, shows direct *Before vs. After* comparisons, and lets visitors run an automation right on the page.

**Result:** fast, zero-backend demo (~74 kB gzip) that proves operational value in seconds.

## Decisions and review

- **What I ruled out:** traditional category menus and external API calls that would expose keys on the client.
- **Trade-off:** deterministic frontend logic to guarantee instant response, zero cost, and safe static hosting.
- **Human review:** every sandbox output includes a one-click copy action for human editorial review before publishing.
