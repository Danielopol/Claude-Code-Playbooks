# Three.js 3D Rendering Skills: Working Guide

This project uses Meng To's open-source 3D rendering skills (MIT licence, https://github.com/MengTo/Skills/tree/main/agent-skills/3d). They are 36 focused skills for atmospheric Three.js scenes: water, skies and light, materials, buildings, creatures, cameras and interactive objects. Each has step-by-step implementation guidance, performance advice and a verification checklist, and many come with a runnable demo.

This file is a working guide, not the skills themselves. Install the ones the project needs (see "Install"), and use this guide to pick the right one.

## Install

The repository has no installer yet. Copy each skill folder you want into your skills directory:

```bash
git clone --depth 1 https://github.com/MengTo/Skills.git /tmp/mengto-skills
mkdir -p ~/.claude/skills
cp -r /tmp/mengto-skills/agent-skills/3d/3d-sky-rays ~/.claude/skills/
```

Copy the whole folder, not just `SKILL.md`: many skills read files next to them (references, assets, example checks). Use `.claude/skills/` inside the project instead of `~/.claude/skills/` to install for one project only.

## How to use them

- **Pick the narrowest skill that fits.** "Add sun shafts through the trees" is `3d-sky-rays`, not a general scene skill. Combine skills only when the scene needs it, for example a sky background, sky rays and falling leaves together.
- **Fit the existing project.** Keep the project's renderer (WebGL or WebGPU), camera behaviour, colour pipeline and visual style. The skills say how to adapt their recipes; they are not a reason to rebuild a scene.
- **Use the checklists.** Each skill ends with checks to run. Look at the result in a browser at the sizes and pixel densities the project targets before calling it done.
- **Name the skill in the request** when you want a specific one: "Use 3d-ultra-realistic-water to add an open ocean with a ship's wake."

## The catalogue

### Water and atmosphere
- `3d-ultra-realistic-water`: open ocean with detailed waves, sun glitter, foam, a ship's wake and a seamless horizon
- `3d-harbour-water`: sheltered harbours with dock and sign reflections, rain rings, bobbing boats and wakes
- `3d-underwater-god-rays`: light shafts through water converging on the sun, with caustics
- `3d-sky-background`: procedural or panoramic sky with horizon haze and matching sunlight
- `3d-sky-rays`: sunlight shafts shaped by roofs and foliage
- `3d-four-seasons`: spring, summer, autumn and winter states for one scene
- `3d-falling-leaves`: instanced leaves that tumble and drift in the wind
- `ride-particles-and-clouds`: pollen, seeds or rain passing the camera under moving cloud layers

### Materials and detail
- `3d-wood-material`, `3d-metal-material`, `3d-cloth-material`, `3d-paper-material`: physically based materials that hold up in close-ups
- `3d-high-resolution-textures`: sharp PBR textures with the right UVs, filtering and loading
- `3d-high-poly-models`: detailed geometry with practical levels of detail
- `3d-wood-lighting-scorecard`: warm interior light on carved wood, plus a script that scores the render out of 10

### Places and architecture
- `3d-modular-buildings`: human-scale streets, facades, entrances and rooftops
- `3d-kasumidera-ultra-realism`: walkable painterly environments with lacquer, joinery and layered clouds
- `light-a-threejs-workspace`: a desk interior with blinds, shadows and window light
- `woodland-chapter-cameras`: one woodland valley staged across scroll chapters
- `3d-virtual-tour`: guided walkthroughs with room and floor-plan navigation
- `3d-construction-sequence`: a structure assembling from wireframe to finished solids
- `3d-survey-scan`: a scanner pulse that traces the scene's mesh edges

### Creatures and characters
- `animate-procedural-birds`, `perching-butterfly`: small animated creatures that hold up in close shots
- `forest-floor-specimen`: an animated fern and moss study
- `rig-modular-characters`: a rigged character from design views, with a Three.js viewer (uses Blender)

### Interaction and objects
- `3d-orbit-inspect-demo`: an object that leans on hover and opens an inspect view on click
- `3d-feature-objects`: a grid of lit objects that turn on hover
- `hover-particle-dissolve`: a surface that breaks into grains under the pointer and reassembles
- `model-threejs-control-icons`: miniature 3D icons for interface controls
- `interactive-topography`: contour maps and raised relief with a seismic wave effect
- `relight-painted-surfaces`: a moving light over a 2D illustration using depth and normal maps

### Cameras and display
- `control-camera-lenses`: focal length, focus tracking and shallow depth of field
- `scroll-fisheye-dolly-zoom`: a scroll-controlled lens that widens into a mild fisheye
- `endless-riding-parallax`: endless rides where the near ground rushes past and distant hills move slowly
- `3d-retina-resolution`: crisp rendering on Retina and HiDPI screens

## Before running bundled scripts

A few skills include helper scripts. Read them first and run them only when the task calls for it:

- `3d-wood-lighting-scorecard` installs `playwright-core` and opens headless Chrome on a local demo page to score it.
- Some demos have a `build.mjs` that rewrites the local copy of three.js for the demo.
- `relight-painted-surfaces` has a Python script that bakes lighting maps, and `rig-modular-characters` uses Blender.
