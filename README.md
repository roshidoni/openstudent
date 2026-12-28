# OpenStudent

> Study abroad. Understand the process. Do it yourself.

OpenStudent is a free, student-first information platform that helps people
study abroad independently through practical guides, scholarship information,
and links to official resources.

The project exists because studying abroad should be understandable without a
consultancy. It organizes scattered requirements into clear steps while
showing readers which statements are official facts, editorial guidance, or
personal experience.

> **Current scope:** Version 1 publishes complete country guides for Latvia, Poland, and Malaysia,
> written primarily for applicants from Uzbekistan. The content model supports
> additional country guides, but incomplete guide skeletons are
> intentionally not published. Countries and scholarships
> named `[TEST]` (slugs starting with `test-`) are made-up previews of a
> multi-country site; they are excluded from public listings and site search.
> Direct preview URLs remain available with a test notice and noindex metadata.

## What the project provides

- Step-by-step country guides covering admissions, documents, visas, costs,
  scholarships, living arrangements, and frequently asked questions.
- Clear labels that separate official requirements, OpenStudent guidance,
  and personal student experience.
- Sources beside claims that can change, plus a visible last-reviewed date.
- A scholarship directory grouped by country, each entry
  with its own page linked back to its country guide.
- Inline explanations for unfamiliar terms (apostille, residence permit,
  proof of funds) with Uzbek equivalents, available directly in the text.
- Printable application and travel checklists for each country.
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
- `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` — server-only settings for
  sending feedback to a Telegram chat. Give the bot permission to send
  messages there and set both values in the deployment environment.
- `REPORT_WEBHOOK_URL` — optional endpoint that receives reports as JSON
  when both Telegram settings are blank.

Both feedback forms use Telegram first. An incomplete Telegram configuration
or a delivery failure leaves the message in the form for retrying. When neither
Telegram nor a webhook is configured, reports are written to `data/reports/`.
On serverless hosts, configure Telegram or a webhook because local files may
be read-only or temporary.

The correction form requires JavaScript. Unsent text stays in the open page's
memory while retrying; it is not saved across a reload.

## Project structure

```text
app/                         Next.js routes, metadata, and server actions
  countries/                 Country directory and guide routes
  scholarships/              Scholarship directory and detail routes
  contribute/                Contribution and correction-report page
components/                  Shared UI, navigation, search, and MDX components
content/
  countries/<slug>/          Country overview and section MDX files
  universities/              Unpublished university profiles kept for future use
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

<Guidance>OpenStudent's plain-language explanation of the process.</Guidance>

<Experience>
  Personal student experience, never presented as a requirement.
</Experience>
```

Wrap unfamiliar words in `<Term>` so readers can tap them for a short
explanation: `You need an <Term>apostille</Term> on your diploma.` Terms are
defined in `content/glossary.json`.

Fees, deadlines, immigration rules, and other changing requirements must cite
an official source.

Read [CONTRIBUTING.md](./CONTRIBUTING.md) for required frontmatter, editorial
standards, and instructions for adding countries and scholarships.

## Project scope

OpenStudent is intentionally an information product. Version 1 does not
include authentication, accounts, forums, comments, dashboards, direct
messaging, advertising, consultancy services, or recommendation systems.

## Contributing

You do not need to be a developer to contribute. Useful contributions include:

- correcting an outdated fee, deadline, or requirement;
- adding or improving an official source;
- clarifying confusing guidance;
- sharing first-hand student experience with the correct label;
- completing a new country or scholarship guide; and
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
- [Writing guide](./docs/writing.md) — Uzbek spelling, terminology, and translation
- [Agent guidance](./AGENTS.md) — repository conventions for coding agents

## License

No open-source license has been published for this repository yet. The source
may be visible, but that alone does not grant permission to use, modify, or
redistribute it. A license must be added before the project can accurately be
described as open source.
