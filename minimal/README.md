# Minimal site

This is the production site, served at <https://v993.github.io/LeonardoMatone/>.
It is a Vite + React app. The CRA app at the repo root is the old version and is no longer deployed.

To change what the site says, edit `content/content.json` and `content/images/`.
See [`content/README.md`](content/README.md). No code changes are needed.

## Requirements

- Node.js 20.19+ or 22.12+ (Vite 8 needs one of these)
- npm

## Run locally

```sh
cd minimal
npm install
npm run dev        # dev server with live reload, at http://localhost:5173
```

To check the production build before deploying:

```sh
npm run build      # writes the static site to dist/
npm run preview    # serves dist/ at http://localhost:4173
```

When it builds, the site:

- fills the page `<title>` and meta description from `site.title` and `site.description` in `content/content.json` (see `vite.config.js`)
- sets the "last updated" date to the month and year of the build, so rebuild before each deploy

`base: './'` in `vite.config.js` makes every asset path relative.
That way the same `dist/` works at the `/LeonardoMatone/` subpath, at a domain root, or opened locally.

## Deploy

GitHub Pages serves the root of the `gh-pages` branch (Settings → Pages → Source: `gh-pages`, `/`).
To deploy, build `dist/` and push it to that branch:

```sh
cd minimal
npm run build
npx gh-pages -d dist --nojekyll -m "Deploy minimal site: <what changed>"
```

- `npx gh-pages` uses the `gh-pages` package installed at the repo root (run `npm install` there first if needed).
- `--nojekyll` adds a `.nojekyll` file so GitHub Pages serves the files as they are, without running Jekyll.
- The push replaces everything on `gh-pages` with the contents of `dist/`. Your git credentials need push access to `origin`.
- GitHub Pages usually updates within a minute or two. Check the run under the repo's **Actions** tab (named "pages build and deployment"), then hard-refresh the site.

Deploying does not commit your source changes. Commit and push `main` separately so the source matches what is live.

### Rolling back

Every deploy is a commit on `gh-pages`. To put an earlier version back live, either:

- check out the matching commit on `main`, then build and deploy again, or
- reset the branch to an earlier deploy: `git push --force origin <old-commit>:gh-pages`
  (list the deploys with `git log origin/gh-pages`).
