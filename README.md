# portfolio

Milan Hokkanen's personal website: a blog, an about page and a list of projects. It lives at https://hokkanen.io. It is a static [Astro](https://astro.build/) site, deployed to Cloudflare Workers static assets.

## Commands

| Command           | What it does                                      |
| ----------------- | ------------------------------------------------- |
| `pnpm dev`        | Start the dev server                              |
| `pnpm build`      | Type-check, build to `dist/`, index for search    |
| `pnpm preview:cf` | Build and serve locally with Wrangler             |
| `pnpm run deploy` | Build and deploy to Cloudflare (`wrangler login`) |

## Content

- Posts: `src/content/posts/`
- Pages (about): `src/content/pages/`
- Projects: `src/content/projects/`, one YAML file each
- Images: `src/assets/images/`
- Site settings: `astro-paper.config.ts`

Based on [AstroPaper](https://github.com/satnaing/astro-paper) by Sat Naing (MIT, see [LICENSE](LICENSE)).
