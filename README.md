# Deterministic Concurrency

Website for *Deterministic Concurrency* by Edward Ashford Lee, forthcoming from ACM Press in 2027.

The site is built with [Astro](https://astro.build) and deployed to GitHub Pages, in the same way as [reactor-model.org](https://reactor-model.org).

Once published, the site is at [lf-lang.github.io/deterministic-concurrency](https://lf-lang.github.io/deterministic-concurrency/).

## Project structure

```text
/
├── Chapters/                # manuscript PDFs (sample chapters)
├── img/                     # full-resolution cover and photographs
├── public/                  # favicon; chapter PDFs are copied here at build time
├── src/
│   ├── assets/              # web-sized images used by the page
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
└── package.json
```

`src/assets/photos/` holds web-sized copies of the files in `img/`. The sample-chapter PDFs stay in `Chapters/` and are copied into `public/chapters/` whenever Astro starts.

## Commands

Run from the repository root:

| Command           | Action                                          |
| :---------------- | :---------------------------------------------- |
| `npm install`     | Install dependencies                            |
| `npm run dev`     | Start the local dev server at `localhost:4321/deterministic-concurrency/` |
| `npm run build`   | Build the production site to `./dist/`          |
| `npm run preview` | Preview the production build locally            |

The dev server and the production site both use the `/deterministic-concurrency/` base path, matching GitHub Pages.

## Deployment

The GitHub Actions workflow in `.github/workflows/deploy.yml` publishes the `main` branch to [https://lf-lang.github.io/deterministic-concurrency/](https://lf-lang.github.io/deterministic-concurrency/).

In the repository settings, open **Pages** and set **Build and deployment → Source** to **GitHub Actions**. After that, every push to `main` deploys the site.

To serve the site from a custom domain later, add `public/CNAME`, set `site` in `astro.config.mjs` to that origin, and remove `base`.
