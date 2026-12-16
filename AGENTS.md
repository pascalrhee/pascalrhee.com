## Development

Use Node 22 from .nvmrc, run npm ci, and start Vite with npm run dev.
For Cloudflare routing and headers, run npm run build followed by npx wrangler dev.

## Documentation

- [Vite guide](https://vite.dev/guide/)
- [React Router documentation](https://reactrouter.com/)
- [Cloudflare Workers static assets](https://developers.cloudflare.com/workers/static-assets/)

## Required change verification

Before implementation, identify the requested outcome and acceptance criteria.
Before pushing, run `npm ci`, `npm run verify:release`, and
`npx wrangler deploy --dry-run` on the final revision. Do not bypass failures.
Install this clone's pre-push guard with `npm run setup:hooks`.
For UI changes, additionally check desktop/mobile layouts, keyboard focus,
reduced motion, JavaScript-disabled navigation, and browser-console errors.
Report passed, failed, and unrun checks separately. A local build or Git push
is not evidence of deployment: verify the exact remote commit, hosted build,
and live routes/headers after authorized publication.
Do not change remote branch protection or security settings without permission.
