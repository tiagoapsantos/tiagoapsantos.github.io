---
locale: en
kind: Local prototype · Own project
title: FrameFlow Studio
translationKey: frameflow-studio
caseStudy: true
sourceUrl: https://github.com/tiagoapsantos/frameflow-studio
description: "A tool that animates still images and exports video, with a visual editor, keyframes and a timeline. A local prototype I designed and built with Claude Code."
tags: [React, TypeScript, Remotion, Konva, IndexedDB]
video:
  src: /videos/amolador-video-en.mp4
  poster: /images/projects/amolador-video-vertical-en.webp
  title: Example exported with FrameFlow Studio — vertical trailer for the fictional book The Last Knife Grinder (15 s, no audio).
  width: 1080
  height: 1920
images:
  - src: /images/projects/frameflow-editor.webp
    width: 1459
    height: 1225
    alt: Local FrameFlow Studio interface with project library, demo composition and visual editor controls.
  - src: /images/projects/frameflow-timeline.webp
    width: 1423
    height: 1208
    alt: Demo composition timeline showing layers, properties and keyframe markers.
---

## Context and goal

FrameFlow Studio is a personal portfolio demonstration exploring 2D animation from static images. It is not a commercial product, and there is no public web demo of the application. The source code is available on GitHub. The video above is an example exported with the tool: the 15-second trailer for the fictional book *The Last Knife Grinder*, with AI-generated illustrations.

## Features

The prototype imports PNG and WebP images, positions layers in a visual editor, and defines keyframes and timing on a timeline. It includes a Remotion preview, visual references, a local project library and portable backups. MP4 rendering runs locally.

## Technical decisions

React, TypeScript and Konva support the interface; a JSON-based animation engine is shared by the Player and the Remotion renderer. IndexedDB stores projects and images in the browser. Backups keep visual references separate from video assets.

## Limitations

There is no Windows installer. Export requires the local development server and a compatible browser; storage depends on the browser profile. Individual editing of group children and audio are not yet available. Dependencies retain their own licensing terms.
