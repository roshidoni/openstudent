# Open Student

> Study abroad. Understand the process. Do it yourself.

Open Student is a free, student-first information platform that helps people
study abroad independently through practical guides, scholarship information,
university information, and links to official resources.

The project exists because studying abroad should be understandable without a
consultancy. It organizes scattered requirements into clear steps while
showing readers which statements are official facts, editorial guidance, or
personal experience.

> **Current scope:** Version 1 publishes complete country guides for Latvia, Poland, and Malaysia,
> written primarily for applicants from Uzbekistan. The content model supports
> additional countries and universities, but incomplete guide skeletons are
> intentionally not published. Countries, universities, and scholarships
> named `[TEST]` (slugs starting with `test-`) are made-up previews of a
> multi-country site; they are excluded from public listings and site search.
> Direct preview URLs remain available with a test notice and noindex metadata.

## What the project provides

- Step-by-step country guides covering admissions, documents, visas, costs,
  scholarships, living arrangements, and frequently asked questions.
- Clear labels that separate official requirements, Open Student guidance,
  and personal student experience.
- Sources beside claims that can change, plus a visible last-reviewed date.
- Scholarship and university directories grouped by country, each entry
  with its own page linked back to its country guide.
- Inline explanations for unfamiliar terms (apostille, residence permit,
  proof of funds) with Uzbek equivalents, available directly in the text.
- Application templates, printable country checklists, and a browser-only
  budget worksheet using the student's own amounts in a single currency.
- Breadcrumbs, a per-guide section menu with on-page headings, and
  previous/next links on every guide page.
- Site-wide search using an index generated from published MDX content.
- Responsive, accessible pages with metadata, a sitemap, and robots rules.
- A report form for corrections and outdated information.

## Principles

- **Student first:** help people make informed decisions for themselves.
- **Independent:** explain direct application routes without creating
  dependence on agencies.
- **Transparent:** distinguish facts, guidance, and experience.
- **Trustworthy:** prefer government, embassy, university, and official
  scholarship sources.
- **Maintainable:** keep content in reviewable MDX files and record when it was
  last checked.

## Configuration

The application works locally without environment variables. Copy
`.env.example` to `.env.local` when you need overrides:

```bash
cp .env.example .env.local
```

- `NEXT_PUBLIC_SITE_URL` — canonical production URL used by metadata, robots,
  and the sitemap. Set this in production.
- `NEXT_PUBLIC_REPOSITORY_URL` — optional public repository link.
- `NEXT_PUBLIC_CONTACT_EMAIL` — optional contact address.
- `REPORT_WEBHOOK_URL` — optional endpoint that receives submitted correction
  reports as JSON.

Correction reports are sent to `REPORT_WEBHOOK_URL` when configured; otherwise
they are written to `data/reports/`. The form confirms success only after the
webhook returns a successful response or the local write completes. Delivery
failures leave the message in the form for retrying. On ephemeral or serverless
hosting, configure `REPORT_WEBHOOK_URL` for durable delivery; local files do not
persist there.

The correction form requires JavaScript. Unsent text stays in the open page's
memory while retrying; it is not saved across a reload.

## Project structure

```text
app/                         Next.js routes, metadata, and server actions
  countries/                 Country directory and guide routes
  universities/              University directory and detail routes
  scholarships/              Scholarship directory and detail routes
  contribute/                Contribution and correction-report page
components/                  Shared UI, navigation, search, and MDX components
content/
  countries/<slug>/          Country overview and section MDX files
  universities/              One MDX file per university, when available
  scholarships/              One MDX file per scholarship
  pages/                     Standalone editorial pages
  glossary.json              Definitions and aliases for inline term popovers
lib/                         Content loaders, search, configuration, and styles
public/                      Static assets
```

Routes are derived from the content tree. For example,
`content/countries/latvia/visa.mdx` becomes
`/countries/latvia/visa`, and `content/scholarships/erasmus-plus.mdx`
becomes `/scholarships/erasmus-plus`. Adding a complete country folder also
adds it to the country directory, footer, search index, and sitemap.

## Working with content

Every editorial page is an MDX file with YAML frontmatter. A typical country
section starts like this:

```mdx
---
title: "Visa and residence"
navLabel: "Visa"
description: "How the Latvian student visa and residence process works."
order: 3
lastReviewed: "1 September 2026"
sources:
  - label: "Office of Citizenship and Migration Affairs"
    url: "https://www.pmlp.gov.lv/en"
---
```

Use the information labels in the body to make the status of each claim
explicit:

```mdx
<Official>
  Backed directly by an authoritative source. Link that source nearby.
</Official>

<Guidance>Open Student's plain-language explanation of the process.</Guidance>

<Experience>
  Personal student experience, never presented as a requirement.
</Experience>
```

Wrap unfamiliar words in `<Term>` so readers can tap them for a short
explanation: `You need an <Term>apostille</Term> on your diploma.` Terms are
defined in `content/glossary.json`.

Fees, deadlines, immigration rules, and other changing requirements must cite
an official source. University pages should link to their country guide rather
than duplicating country-level visa, money, or housing information.

Read [CONTRIBUTING.md](./CONTRIBUTING.md) for required frontmatter, editorial
standards, and instructions for adding countries, universities, and
scholarships.

## Project scope

Open Student is intentionally an information product. Version 1 does not
include authentication, accounts, forums, comments, dashboards, direct
messaging, advertising, consultancy services, or recommendation systems.

## Contributing

You do not need to be a developer to contribute. Useful contributions include:

- correcting an outdated fee, deadline, or requirement;
- adding or improving an official source;
- clarifying confusing guidance;
- sharing first-hand student experience with the correct label;
- completing a new country, university, or scholarship guide; and
- improving the application, accessibility, or documentation.

Before opening a pull request:

1. Verify changing claims against authoritative sources.
2. Update the page's `lastReviewed` date when you have rechecked it.
3. Keep language practical, neutral, and free of guarantees or sales claims.
4. Run `bun run build`.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the complete contribution guide.

For incorrect or outdated information on the live site, use the report form at
the bottom of the relevant page and include an official source when possible.

## Documentation

- [Contribution guide](./CONTRIBUTING.md) — setup, editorial rules, and content
  schemas
  principles, boundaries, and information model
- [Agent guidance](./AGENTS.md) — repository conventions for coding agents

## License

No open-source license has been published for this repository yet. The source
may be visible, but that alone does not grant permission to use, modify, or
redistribute it. A license must be added before the project can accurately be
described as open source.
