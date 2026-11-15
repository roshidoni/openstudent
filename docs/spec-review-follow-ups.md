# Spec review follow-ups

Reviewed on 4 November 2026. These five findings remain open for later work.
The review covered the current working tree, including uncommitted changes.

## 1. Correction reports can disappear after a success message — P1

- **Location:** `app/actions/report.ts`, `submitReport` and its `after` callback.
- **Problem:** Delivery starts after the action returns success. Webhook HTTP
  errors are not checked, and storage errors are only logged. On read-only
  hosting, a webhook failure leaves no durable report while the student is told
  it was received.
- **Expected behavior:** Confirm durable acceptance before returning success.
  Check webhook response status and surface delivery failures or use a durable
  queue with retries.
- **Verify later:** Simulate a failing webhook and unavailable filesystem; the
  form must not report success unless a durable destination has accepted the
  report. Also check the successful delivery path.

## 2. Ordinary Uzbek keyboard input misses search results — P2

- **Location:** `lib/search.ts`, `tokenizeQuery`, `scoreDoc`, and highlighting.
- **Problem:** Matching only lowercases text. In the reviewed content, `o'qish`
  returned no results while `oʻqish` returned 16; `sug'urta` returned none while
  `sugʻurta` returned seven.
- **Expected behavior:** Normalize common Uzbek apostrophe variants in queries
  and indexed text, preserving original spelling in displayed text.
- **Verify later:** Straight and typographic apostrophes produce equivalent
  matches, ranking, excerpts, and highlights.

## 3. Search excludes later parts of longer guides — P2

- **Location:** `lib/search-index.ts`, `BODY_LIMIT` and body truncation.
- **Problem:** Search bodies stop at 4,000 characters. `rentgen` returned no
  results despite appearing later in the Latvia visa guide. Searching `780`
  also omitted that guide despite the number appearing in its text.
- **Expected behavior:** Index the complete content, or split guides into
  searchable sections while keeping the browser payload reasonable.
- **Verify later:** Terms near the end of long guides return the relevant page
  with a useful excerpt, including the examples above.

## 4. Required Uzbek translation is incomplete — P2

- **Location:** `app/page.tsx`, directory pages, `content/pages/about.mdx`,
  `content/pages/resources.mdx`, and shared interface components.
- **Problem:** The writing guide requires all reader-facing text in Uzbek.
  The homepage, directories, About, Resources, and many shared labels remain
  English while guide content and navigation are Uzbek.
- **Expected behavior:** Complete the Uzbek translation, including form labels,
  status/error messages, search prompts, metadata, and accessible names. Keep
  English terms where readers must recognize them on official forms.
- **Verify later:** Review the main discovery, reading, search, and reporting
  flows in Uzbek. Update language attributes as the remaining English passages
  are translated.

## 5. Contribution instructions omit contact destinations — P2

- **Location:** `app/contribute/page.tsx` and `lib/site.ts`.
- **Problem:** Visitors are told to use the repository or email, but neither
  destination is displayed. `siteConfig.repositoryUrl` and
  `siteConfig.contactEmail` are configured but never used.
- **Expected behavior:** Display repository and email links when configured.
  When absent, give an available contribution route without inventing contact
  details or directing readers to a missing destination.
- **Verify later:** Check the contribution page with both values set and with
  each value absent. Every suggested contribution method must be reachable.
