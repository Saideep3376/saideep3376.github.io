# saideep3376.github.io

Personal portfolio of **Sri Sai Deep Duduka**, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Where things live

| What | File |
| --- | --- |
| Name, intro, stats, education, publications, awards, skills, languages | `src/data/profile.ts` |
| Projects (one file each) | `src/content/projects/*.md` |
| Experience (one file each) | `src/content/experience/*.md` |
| Photos and videos | `public/images/...` |
| CV download | `public/files/Sri_Sai_Deep_Duduka_CV.pdf` |

## Adding a photo or video

Put the file in `public/images/projects/` and set `src` on the matching `cover` or `gallery` item in the project's Markdown file:

```yaml
cover:
  src: /images/projects/auv-pool-test.jpg
  alt: The AUV during pool testing
gallery:
  - src: /images/projects/auv-run.mp4
    alt: Underwater run
    type: video
```

Any item without `src` shows a "coming soon" placeholder. For your profile photo, add `public/images/profile.jpg` and set `photo: '/images/profile.jpg'` in `src/data/profile.ts`.

## Running locally

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # production build in dist/
```

Pushing to `main` deploys automatically through `.github/workflows/deploy.yml` (GitHub Pages source must be set to **GitHub Actions**).
