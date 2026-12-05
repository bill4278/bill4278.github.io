# Static GitHub Pages setup

Upload `build.js` to the repository root and upload `.github/workflows/pages.yml` **with its folders preserved**. In GitHub, open Settings → Pages and set Source to GitHub Actions. Then open Actions and confirm the workflow succeeds.

After that, edit only `content.js`. Every commit builds a static page that crawlers can read without JavaScript.
