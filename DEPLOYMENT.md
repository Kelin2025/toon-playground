# Deployment Guide

## Live URL
https://toon-playground.pages.dev

## Quick Deploy
```bash
bun run deploy
```

## Manual Deployment Steps

1. Build the project:
```bash
bun run build
```

2. Deploy to Cloudflare Pages:
```bash
bunx wrangler pages deploy dist --project-name toon-playground
```

## Project Setup

The project is deployed on Cloudflare Pages with the following configuration:
- **Project Name:** toon-playground
- **Production Branch:** main
- **Build Command:** `bun run build`
- **Build Output Directory:** `dist`
- **Framework:** Static HTML (Bun bundler)

## Deployment URL Structure
- Production: https://toon-playground.pages.dev
- Preview deployments: https://[commit-hash].toon-playground.pages.dev

## Cloudflare Dashboard
Access your deployments at: https://dash.cloudflare.com/pages

## Environment Variables
No environment variables are required for this static site.
