# AETHER-09 // Sci-Fi Holographic HUD Portfolio

An interactive 3D WebGL & Holographic HUD portfolio built with **React**, **Vite**, **Three.js (custom GLSL shaders)**, **Tailwind CSS**, and a procedural **Web Audio API** synthesizer.

## Features

- **Custom GLSL Neural Core & Starfield**: Real-time gyroid-displaced 3D holographic core with Fresnel rim lighting, scanning elevation bands, gyroscopic rings, and shockwave pulse physics (`Space` or `PULSE` button).
- **Interactive 3D Skill & System Constellation**: 14 raycast-interactive 3D nodes connected by synaptic filaments, drag-to-orbit inertia, cluster filtering, and 3D-to-2D projected HUD targeting reticles.
- **Procedural Web Audio Synth**: Built-in Web Audio API ambient harmonic pad + tactile UI micro-SFX with zero external audio assets.
- **Neural Command Link (`Ctrl+K` / `Cmd+K`)**: Instant command palette & local AETHER-AI assistant (`goto deployments`, `theme amber`, `pulse`, `ask aether-kv`).
- **4 Live HUD Spectrum Themes**: `AETHER CYAN`, `SOLAR AMBER`, `VOID CRIMSON`, and `MATRIX CORE`.

## Quick Start

```bash
npm install
npm run dev
```

## Customization

Edit `src/data/portfolioData.js` to update your name, callsign, bio, metrics, 3D constellation nodes, flagship deployments, experience log, and contact links.
