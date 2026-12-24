# AILA Pixel GUI

<p align="center"><img src="brand/banner.svg" alt="A.I.L.A. - a 16-bit face for an AI assistant" width="100%"></p>

A futuristic 16-bit pixel-art interface for **A.I.L.A.**, an AI life assistant.

**Stack:** React, Vite, TypeScript, Tailwind CSS, Radix UI.

## What is here

- Black background, amber/gold accents and white text, drawn as pixel art
- An animated mascot (AILA) with several states
- A set of pixel-art UI primitives (buttons, panels, frames)
- A design-system write-up in `design.md`, `design-system.md` and `FEATURES_SUMMARY.md`
- `client/`, `server/` and `shared/` workspaces

## Run locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

`pnpm build` builds for production, `pnpm check` typechecks.

## Pixel art

Every mascot state and icon is a pixel-art SVG in `client/public/pixel/`, drawn
by `scripts/generate-pixel-assets.mjs` (`pnpm assets`). Nothing is loaded from an
external image host, so the interface looks the same offline.

| File | What it is |
|---|---|
| `mascot-{idle,working,happy,asking,stopped}.svg` | 32x32 mascot states |
| `icon-{home,chat,settings,user,power,check,close,search,star,heart}.svg` | 16x16 icons |

## Status

UI prototype. The interface and the design system are complete and the app builds;
it is not connected to a production assistant backend, and the `server/` entry only
serves the built client.

## Credits

The initial scaffold was generated with Manus. Its hosted image store, debug
collector and runtime plugin were removed: the assets are now drawn in this
repository by `scripts/generate-pixel-assets.mjs`.

## License

MIT. See [LICENSE](LICENSE).
