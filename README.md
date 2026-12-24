# homepage

Milan Hokkanen's personal website: a blog, an about page and a list of projects. It lives at https://hokkanen.io. It is a static [Astro](https://astro.build/) site.

## Commands

| Command        | What it does                                   |
| -------------- | ---------------------------------------------- |
| `pnpm dev`     | Start the dev server                           |
| `pnpm build`   | Type-check, build to `dist/`, index for search |
| `pnpm preview` | Serve the built site locally                   |
| `pnpm check`   | Check formatting, lint and types               |
| `pnpm fix`     | Fix formatting and lint                        |

## Content

- Posts: `src/content/posts/`
- Pages (about): `src/content/pages/`
- Projects: `src/content/projects/`, one YAML file each
- Images: `src/assets/images/`
- Site settings: `site.config.ts`
