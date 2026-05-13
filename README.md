# Thinking in Inference — Skill Tree PWA

A 70-node skill tree from "I write code" to Staff-level LLM Inference Systems Engineer. Installable as a PWA on your phone.

## What this is

An opinionated curriculum-as-a-map for one specific career goal: hardware-aware LLM deployment, memory efficiency, throughput-per-watt. 70 nodes across 8 skill areas plus 6 signature capstones. Every node has a strict checkpoint — a real artifact (repo, blog post, writeup, recording) that becomes part of your portfolio.

**Prerequisite gating** means you can never accidentally pick a node three levels above your current ability. The tree is fully visible as a map, but locked nodes stay locked. For any locked node, the app shows the chain of prereqs needed to unlock it.

**Two views of the same data**: organize by skill area (Systems, GPU, Transformers, Memory, Serving, Distributed, Profiling, Ops) or by phase of your career roadmap (Foundations → Signature Artifact → Packaging → Role Placement → Staff Trajectory).

## Run locally

You need Node.js 18+.

```bash
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. That's your deployable site.

## Deploy

### Vercel (easiest)
1. Push to GitHub
2. Go to vercel.com, sign in with GitHub
3. Add New Project → pick the repo → Deploy
4. Get a URL like `thinking-in-inference.vercel.app`

### Netlify
1. Push to GitHub
2. netlify.com → Add new site → Import from Git
3. Build command: `npm run build` · Publish directory: `dist`

### GitHub Pages
1. Push to GitHub
2. In `vite.config.js`, add `base: '/your-repo-name/'` inside `defineConfig({ ... })`
3. Set up the GitHub Pages deploy action (Vite has a template)

## Install on your phone

Once deployed, open the URL on your phone:

**iPhone (Safari):** tap share → "Add to Home Screen"
**Android (Chrome):** tap three-dot menu → "Install app"

## How to use it

1. **Home tab** shows your overall progress, the recommended next node, anything in-progress, recent wins, and area progress.
2. **Tree tab** shows the full taxonomy. Toggle between "By Area" and "By Phase". Tap any node to open its detail screen.
3. **Portfolio tab** is your evidence archive — every completed checkpoint, sortable by recency, linking back to the URL or text writeup you submitted.

On a node detail screen, you can:
- See its prereqs (tap to navigate)
- See its description and checkpoint deliverable
- For locked nodes, see the "path to unlock"
- See its resources (each tagged with confidence: VERIFIED / CANONICAL / AUTHOR)
- Take notes
- Mark it "in progress" (Start) or submit a checkpoint to complete it

When you submit a checkpoint, paste a URL or a text writeup. That entry becomes a portfolio item you can revisit forever.

## Resource confidence tags

- **VERIFIED** (green) — I web-searched and confirmed this resource is current as of build date
- **CANONICAL** (purple) — well-established reference, not freshly re-verified
- **AUTHOR** (gray) — my recommendation based on general knowledge

About 35 of 70 nodes have search-verified resources. The rest are canonical or author-recommended. If you find a stale link, treat it as a flag to search for the current equivalent.

## What's saved

All progress saves to your phone's localStorage. Clear browser data and it's gone — there's no cloud sync.

Stored: which nodes are completed (with evidence + date), which are in-progress, your notes, view preferences.

## Tech

React 18 + Vite + Tailwind + vite-plugin-pwa. ~1300 lines of app code plus the 70-node data file. Single-file React app.

## License

Build whatever you want with it.
