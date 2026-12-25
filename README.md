# Rutuj Dhodapkar — Portfolio

Personal portfolio and engineering workspace for **Rutuj Dhodapkar**, an AI / ML developer and independent product builder based in Pune, India.

- **Portfolio:** https://rutujdhodapkar.tech
- **GitHub:** https://github.com/rutujdhodapkar
- **LinkedIn:** https://linkedin.com/in/rutujdhodapkar
- **X:** https://x.com/rutujdhodapkar
- **Email:** rutujdhodapkar@gmail.com

## About

I study Artificial Intelligence and Machine Learning at JSPM University, Pune. My work spans machine learning, deep learning, NLP, computer vision, full-stack development, cloud integrations, and data systems.

Featured independent products include:

- **DevCraft** — an internship and early-career platform.
- **SourceYard** — a digital marketplace for projects and digital assets.
- **AI / ML projects** — including text emotion detection, diabetes prediction experiments, and computer-vision work.

## Explore the site

This repository contains the portfolio and the full component / block / documentation experience inherited from the upstream project. Existing routes and registry tooling are retained.

- **Portfolio data** — Update profile, projects, experience, education, and stack under [src/features/portfolio/data](./src/features/portfolio/data). Start with [user.ts](./src/features/portfolio/data/user.ts).
- **Blog and docs** — MDX posts and component docs live under [src/features/doc/content](./src/features/doc/content).
- **Components and blocks** — Registry source remains in [src/registry](./src/registry), with package and registry scripts unchanged.
- **Feeds and Markdown** — The project retains RSS feeds and Markdown / LLM-friendly routes.

## Run locally

Requirements: Node.js 22+, pnpm 9+, and Bun for registry generation.

```bash
pnpm install
pnpm dev
```

Build:

```bash
pnpm build
```

The build script first runs `pnpm registry:build`, which uses Bun and the shadcn registry tooling.

## Upstream, license, and branding

This repository is a personal fork of [ncdai/chanhdai.com](https://github.com/ncdai/chanhdai.com), originally created by Nguyen Chanh Dai. The original MIT license and copyright notice are retained in [LICENSE](./LICENSE). Upstream code, component infrastructure, and dependencies remain credited to their respective authors.

The portfolio identity, profile content, project descriptions, links, and site metadata in this fork are customized for Rutuj Dhodapkar. Upstream personal endorsements, awards, sponsor claims, social profiles, and brand assets are not presented as Rutuj's.

See [TRADEMARK.md](./TRADEMARK.md) for the branding policy.
