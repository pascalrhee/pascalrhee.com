# pascalrhee.com

Pascal Rhee’s [personal portfolio](https://pascalrhee.com) uses a React console menu with placeholder project and résumé content. Vite builds the console assets and the static About and Projects pages. Cloudflare Workers Assets serves both.

## Local development

Use the Node version in .nvmrc (22, at least 22.12).

~~~sh
npm ci
npm run setup:hooks
npm run dev
~~~

Vite reloads the local console as you edit. To test the production routes, redirects, and headers locally, run npm run build, then npx wrangler dev.

## From local changes to the live site

1. Work on a task branch. Before pushing, run npm ci, npm run verify:release, and npx wrangler deploy --dry-run.
2. Push the branch and open a GitHub draft PR. The Verify check runs the release gate. Cloudflare posts a hosted preview for the commit so you can test it in a browser.
3. When the checks and preview pass, an authorized merge into protected main starts the Cloudflare production build. The Worker build also runs the release gate.
4. Confirm the exact merge commit and Cloudflare build, then verify the public routes, redirects, API retirement, security headers, and console interactions on the domain.

The release gate checks formatting, secret patterns, Worker types and behavior, published routes and bookmarks, security policy, asset budgets, and dependency advisories at high severity. The pre-push hook requires a clean checkout of the revision being pushed. For UI changes, also check desktop and mobile, keyboard focus, reduced motion, JavaScript disabled, and browser-console errors.

## Site structure

- src/components/ contains the console screens, and src/profileLinks.js holds the GitHub and LinkedIn URLs.
- public/_redirects lists the exact console routes and redirects old Writing URLs to About. The public About and Projects pages keep their existing section bookmarks and work with JavaScript off.
- src/worker/index.ts returns HTTP 410 for retired API routes. The existing Cloudflare KV binding is retained for the historical data.
- scripts/security-headers.mjs generates the CSP and immutable cache headers for the hashed assets. The distribution check caps JavaScript at 120 KiB gzip and HTML at 30 KiB gzip per page.

The console is adapted from Tobias Echenique’s [MIT-licensed Wii portfolio](https://github.com/tobieche110/wii-portfolio). The [MIT notice](public/licenses/wii-portfolio.txt) and [E1234 font license](public/licenses/e1234.txt) ship with the [icon artwork notices](public/licenses/icon-artwork.txt) and the [bundled dependency notices](https://pascalrhee.com/licenses/dependencies.txt). The interface uses original chimes and a hand cursor drawn for this portfolio.
