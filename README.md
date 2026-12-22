# saideep3376.github.io

Portfolio of **Sri Sai Deep Duduka**, built with [Astro](https://astro.build) and served by GitHub Pages.

## Where things live

| What | File |
| --- | --- |
| Name, intro, results, paper, background, skills | `src/data/profile.ts` |
| Projects, one file each | `src/content/projects/*.md` |
| Simulations, and the text around them | `src/demos/*.ts`, `src/demos/config.ts` |
| CV download, without a phone number | `public/files/Sri_Sai_Deep_Duduka_CV.pdf` |

## Adding photos and videos

Put the files in `public/images/projects/`, then list them in the project's Markdown file. The section appears once it has something in it.

```yaml
media:
  - src: /images/projects/auv-pool.mp4
    alt: The vehicle holding depth in the pool
    caption: Pool test, 2025
```

For a portrait, add `public/images/profile.jpg` and set `photo: '/images/profile.jpg'` in `src/data/profile.ts`.
To say what you would do differently on a project, add a `lessons:` line to its file.

## Running it

```bash
npm install
npm run dev     # http://localhost:4321
npm test        # checks that the simulations really hold formation, depth, weight and distance
npm run build
```

Pushing to `main` deploys through `.github/workflows/deploy.yml`.
