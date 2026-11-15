# Contributing to Open Student

Thank you for helping make studying abroad more understandable. There are two
ways to contribute: **content** (no coding needed) and **code**.

## Contributing content

All site content lives in `content/`. Pages use MDX files with YAML
frontmatter followed by Markdown; inline term definitions use
`content/glossary.json`. You can edit content without touching any
application code.

### Content rules

1. **Source important claims.** Fees, deadlines, and legal requirements must
   link to an official source: government, embassy, university, or official
   scholarship organization. Do not cite consultancy websites as authority.
2. **Label information types.** Use the three callout components:
   - `<Official>` — directly supported by an authoritative institution.
   - `<Guidance>` — Open Student's plain-language explanation or advice.
   - `<Experience>` — personal student experience. Never present it as an
     official requirement.
3. **Explain unfamiliar words.** Wrap the first use of a document, visa, or
   university term on a page in `<Term>`: `<Term>apostille</Term>`. Readers
   tap or hover it for a short explanation with the Uzbek equivalent. Terms
   live in `content/glossary.json`; match by name or alias, or pass an
   id when the text differs: `<Term id="residence-permit">TRP</Term>`. An
   unknown term fails the build. Do not put `<Term>` inside links or
   headings.
4. **Update the review date.** When you verify a page against its official
   sources, set `lastReviewed` in the frontmatter (format: `30 August 2026`).
5. **Write plainly.** Short sentences, concrete numbers, no sales language,
   no fake urgency, no "guaranteed" anything.

### Editing an existing page

1. Find the file (URLs mirror the folder structure — for example,
   `/countries/latvia/visa` is `content/countries/latvia/visa.mdx`).
2. Edit, commit, and open a pull request.
3. A maintainer checks claims against the linked official sources before
   merging.

If you don't use GitHub, send corrections through the report form on any
guide, or see [Contribute](/contribute).

### Adding a country guide

Create `content/countries/<slug>/` with:

- `index.mdx` — overview. Frontmatter requires `name`, `title`,
  `description`, `summary`, `lastReviewed`, `sources`. Add `flag` with
  equal-width stripes (repeat a color for a wider band):

  ```yaml
  flag:
    colors: ["#9e3039", "#9e3039", "#ffffff", "#9e3039", "#9e3039"]
    direction: horizontal # or vertical
  ```

- One `.mdx` file per section (admissions, documents, visa, money,
  scholarships, living, faq). Frontmatter requires `title`, `navLabel`,
  `description`, `order` (navigation position), `lastReviewed`, `sources`.

The country automatically appears in `/countries`, the footer, search, and
the sitemap. Its overview page lists the section cards plus every
university and scholarship whose `country` matches the folder name. A new
country guide should be **complete** before it is merged — an empty
skeleton is worse for students than no page.

### Test content

Folders and files whose slug starts with `test-` hold made-up preview
content (`[TEST]` in every name, `test: true` in frontmatter). Test pages
show a notice and are marked `noindex`. Public listings, navigation, site
search, and the sitemap exclude them. Direct preview URLs remain available
for development review. Use `test: true` or a `test-` slug to keep previews
out of public discovery.

### Adding a university

Add one file to `content/universities/` with `name`, `title`,
`description`, `country` (country folder name), `city`, `officialWebsite`,
`summary`, `lastReviewed`, and `sources`. Only add a university when there is
enough useful, verified information to help applicants. Link to the country
guide instead of duplicating country-level information (visa, money,
housing).

### Adding a scholarship

Add one file to `content/scholarships/` with `name`, `title`,
`description`, `provider`, `officialWebsite`, `summary`, `order`,
`lastReviewed`, and `sources` frontmatter. Set `country` to the country
folder name, or leave it out for funding that applies to any country. Each
scholarship gets its own page at `/scholarships/<slug>`, and `/scholarships`
groups them by country.

## Contributing code

### Requirements

- [Bun 1.4](https://bun.sh/docs/installation) or a compatible newer release
- Git

### Clone and set up the project

Replace `REPOSITORY_URL` with the clone URL from the repository host:

```bash
git clone REPOSITORY_URL openstudent
cd openstudent
bun install
bun run dev
```

The development site is available at
[http://localhost:3000](http://localhost:3000).

The application works locally without environment variables. For local
overrides, copy the example file:

```bash
cp .env.example .env.local
```

The available variables are:

- `NEXT_PUBLIC_SITE_URL` — canonical production URL used by metadata, robots,
  and the sitemap. Set this in production.
- `NEXT_PUBLIC_REPOSITORY_URL` — optional public repository link.
- `NEXT_PUBLIC_CONTACT_EMAIL` — optional contact address.
- `REPORT_WEBHOOK_URL` — optional endpoint that receives correction reports as
  JSON. Use this for durable delivery on ephemeral or serverless hosts.

Correction reports are also written to `data/reports/` when the runtime has a
writable filesystem.

### Development commands

```bash
bun run dev      # Start the development server
bun run build    # Create and validate the production build
bun run start    # Serve the production build
```

Run `bun run build` before opening a pull request. It renders the content
routes and catches invalid imports, MDX, and TypeScript errors.

### Guidelines

- TypeScript, App Router, server components by default; client components
  only where interactivity requires them (header menu, search, guide nav).
- Content loading goes through `lib/content.ts` — pages should not read the
  filesystem directly.
- Keep the design calm and practical: typography and hierarchy over
  decoration, no marketing patterns.
- Accessibility is a requirement, not a nice-to-have: semantic HTML,
  keyboard navigability, visible focus states, descriptive link text.

### Out of scope for Version 1

Authentication, user accounts, forums, comments, voting, dashboards, and
recommendation systems. Please don't open PRs adding these yet — see the
product spec for the Version 1 boundary.
