# pascalrhee.com

React/Vite console portfolio preview. The menu, date and time formatter, and experience timeline are adapted from [Tobias Echenique’s portfolio](https://github.com/tobieche110/wii-portfolio/tree/cd9a1778a6e35b7a2304caae8794aa69ea859e64) under its [MIT license](public/licenses/tobias-echenique-mit.txt).

## Development

Use Node 22.19 or later for the release tools.

```sh
npm ci
npm run setup:hooks
npm run dev -- --host 127.0.0.1
```

Open the local URL printed by Vite. The preview has a twelve-slot desktop dashboard and sample content on the Career and Projects pages. Tile and case-study copy lives in `src/portfolio.ts`. To add your own images, place them under `public/images/portfolio/` and set `image.src` to a path such as `/images/portfolio/project.webp`, with an appropriate `image.alt`.

This source adaptation lives on a preview branch of the existing portfolio repository. Vite renders the React components into three static HTML pages. The browser enhances those pages with local time, optional original audio, and panel transitions. Regular links and readable content work before the browser script loads.

## Preview and release

Run the required checks on the final revision before pushing.

```sh
npm ci
npm run verify:release
npx wrangler deploy --dry-run
```

Push the task branch and open a draft pull request to review the diff and GitHub checks. Review the Cloudflare branch preview when its build completes. A separately approved merge to `main` triggers the production build for [pascalrhee.com](https://pascalrhee.com/).

Cloudflare serves Vite's `dist/` output. The Worker still responds with HTTP 410 for retired API routes. The build generates the security headers and verifies the route, redirect, link, and asset budgets. Check the exact commit and hosted build, then test the live routes after an authorized release.

## Layout

- `src/components/MainMenu.tsx` and `src/components/MmFooter.tsx` hold the dashboard adapted from the upstream project.
- `src/clock.ts` ports the date and time formatter from the upstream footer.
- `src/components/WorkExperienceView.tsx` adapts the upstream date, timeline node, and experience card layout.
- `src/App.tsx` and `src/portfolio.ts` hold the static views and replaceable sample content.
- `scripts/` and `tests/` check the build and Worker.
- `vendor/21st/` retains the earlier site's upstream source and license records.
