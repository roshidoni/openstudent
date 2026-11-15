# OpenStudent

Open Student is a free information website that helps students understand and complete studying abroad independently — without a consultancy. Version 1 is static MDX: country guides, university pages, scholarships, and official resources. Country guides for Latvia and Poland are currently published. Add another country by creating a complete folder under `content/countries/`; the app already lists whatever is there.

The product promise: students can do this themselves; the site helps them understand how. Write for people making their own decisions. Label claims with `<Official>`, `<Guidance>`, or `<Experience>`. Link official sources next to requirements. University pages link to the country guide instead of duplicating visa, money, or housing.

Version 1 stays an information site: no authentication, accounts, forums, comments, dashboards, or recommendations.

**Stack and layout:** [README.md](./README.md). **Editing or adding MDX:** [CONTRIBUTING.md](./CONTRIBUTING.md).

## Working in this repo

- If you are adding text content to the project, read [the writing guide](./docs/writing.md). Use it for revisions and translations too.
- Pages load content through `lib/content.ts`. Site name, tagline, and nav live in `lib/site.ts`. Shared wrap and button classes live in `lib/styles.ts`.
- Design is calm and practical: typography and hierarchy over decoration.
- Accessibility is required: semantic HTML, keyboard navigation, visible focus states, descriptive link text.

## Rules

- Create tests only when the user asks.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
