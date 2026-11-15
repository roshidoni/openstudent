# Open Student UX and readability review

**14 November 2026.** I reviewed the current local site in Chrome from the perspective of an Uzbek-speaking student choosing a country, preparing documents, and checking an official requirement. The homepage makes the next action clear. The greatest reading difficulty comes inside the guides, where students have to keep their place across long lines, distinguish consecutive instructions, and carry unfamiliar terms from one paragraph to the next.

## Three changes to make first

### 1. Restore visible steps inside official and guidance boxes

On the Latvia visa page, the ten-item document list begins with “Pasport” and “Invitation number”. Each starts on its own line, but wrapped text and the next document share the same left edge and spacing. Halfway down a phone screen, it is hard to tell where one document ends. The three steps under “Qabul xatidan safargaça” on the Malaysia visa page and the three budget categories on the Latvia money page have the same problem. Chrome renders these as ordered lists with no visible markers. Numbering already works in ordinary article text.

Give ordered lists inside the shared callout visible numbers, hanging indents, and a small gap between items. Check the ten-document list at phone width. Each number should stay beside the first line of its item, with continuation lines aligned under the text. Keep the existing evidence label and source links. [Shared callout](../components/callouts.tsx) · [Latvia visa guide](../content/countries/latvia/visa.mdx)

### 2. Shorten the desktop reading line

At 1440 px wide, the paragraph beginning “Aniq narxlarni universitetlar…” on the Latvia money page spans 772 px. Its first three lines contain **111, 114, and 107 characters**. That paragraph compares three universities’ payment arrangements. Moving from the end of one line back to the correct line on the left takes effort precisely where the reader needs to track which university a condition belongs to.

In a temporary browser experiment, setting that paragraph to **18 px type in a 576 px column** brought the same lines to **75, 74, and 75 characters**. Use that as a starting point for paragraphs, lists, and callout text on wide screens. Let tables use the extra width. At 390 px, the same paragraph already has a 342 px column and about 44 characters on its first line. Preserve the phone gutters. [MDX renderer](../components/mdx.tsx) · [Latvia money guide](../content/countries/latvia/money.mdx)

### 3. Let students search with the spellings they type

I entered each spelling below in the mobile search dialog. A student can know the right word and still see an empty result, which gives them reason to conclude the guide is missing.

| Typed in search | Result shown | Site spelling | Result shown |
| --- | --- | --- | --- |
| `o'qish` | 0 | `öqiş` | 20 |
| `yashash` | 0 | `yaşaş` | 20 |
| `Polsha` | 1, the glossary entry for e-Konsulat | `Polşa` | 20, with the Poland guide first |

Normalize house spellings, common Uzbek digraphs, and apostrophe variants for matching on both sides of the search. Preserve the published spelling in results. A practical acceptance check is that both spellings of Poland return the country guide first and both spellings of the other two words surface the same relevant guides. [Search matching](../lib/search.ts) · [Project spelling conventions](writing.md)

## Reading and navigating on a phone

| Priority and location | What the student encounters | Suggested change |
| --- | --- | --- |
| **High · country comparison** at `/start/compare` | At a 320 px viewport, the three-column table extends to x = 334 px and makes the page scroll sideways. The Poland text crosses the edge of the tinted box. Short lines also make it hard to compare the two answers for a single topic. | At narrow widths, show one topic at a time, with visibly labeled Latvia and Poland answers stacked beneath it. Verify that the original wording and source links stay with their country and the page fits at 320 px. |
| **Medium · scholarship terms** at `/scholarships/banach-nawa` | At 390 px, “Kim uçun?” is vertically centered beside a seven-line eligibility answer. With no row dividers, the label sits beside the middle of the answer and the next row follows immediately. The opening summary already communicates that the round is closed. | Top-align labels with answers and separate rows with spacing. For long answers, place the label directly above the value on phones. Keep the closed-round summary near the title. |
| **Medium · guide openings** at `/countries/latvia/money` | At 390 × 844, the first budget box starts 745 px down. Above it are a breadcrumb, the country section menu, the title and summary, the review date, the source disclosure, and “Şu sahifada”. Only the start of the budgeting advice fits on the first screen. | Consolidate the repeated country and section context and tighten the gaps around metadata. Keep the date, sources, and section jumps available. Aim to show the first complete budget item on this screen. |
| **Medium · country overview** at `/countries/malaysia` | The nine chapter cards are useful to a returning reader. A first-time reader passes all nine before reaching “Hozir qaysi bosqiçdasiz?” at about 1,902 px down on a 390 px phone. This is the section that tells them which chapter applies to their stage. | Move the stage question and its existing links above the full chapter list. Keep direct access to the chapter list for someone returning to a known topic. |

## Wording and finding information

- **Make the first visa paragraph understandable before introducing abbreviations.** The Malaysia visa summary opens with “EMGS, eVAL, Özbekiston fuqarolari uçun SEV, Student Pass…”. The useful explanations come later. Lead with the question the page answers, for example “Qabul xatini oldingiz. Endi qaysi hujjatlarni qayerga topşirasiz?” Introduce each official name beside the action it belongs to. The existing “Özbekiston pasporti bilan SEV kerakmi?” heading and its direct answer are a good model. [Malaysia visa guide](../content/countries/malaysia/visa.mdx)
- **Bring the choice of visa route forward.** On the Latvia visa page, “Toşkentdan qaysi tartibda topşiriladi?” begins about 1,646 px down at 390 px. Its comparison of what happens in Tashkent and what happens in Latvia gives the earlier references to VFS and the embassy their context. Place the two routes immediately after the short scope paragraph. Put each route’s supporting explanation and official link alongside it. [Latvia visa guide](../content/countries/latvia/visa.mdx)
- **Include Malaysia along the main starting path.** The homepage and country directory offer three countries. Following “Qayerdan boşlayman?” leads to stage-based advice that links students to Latvia and Poland. The general resources page also has headings for Latvia, Poland, and Europe, although the Malaysia guide already has a page of official links. Add the relevant Malaysia checklist and resources links at those decision points. The explicitly titled Latvia–Poland comparison can keep its two-country scope. [Start page](../content/pages/start.mdx) · [Resources](../content/pages/resources.mdx) · [Malaysia sources](../content/countries/malaysia/official-links.mdx)
- **Give homepage topic links visible destinations.** Under “Hujjatlar va viza”, the phone shows “Latviya”, “Viza”, “Malayziya”, “Viza”, “Polşa”, “Viza”. The country-name links lead to documents, which is hard to infer from the country name alone. Give each country a row with two links labeled “Hujjatlar” and “Viza”. Apply the same treatment to costs and scholarships. [Homepage](../app/page.tsx)
- **Help readers look up a term by its Uzbek meaning.** The glossary has 50 entries grouped under English initials. A reader who knows “kontrakt” has to know to look under T for “Tuition fee”. Give the glossary a lookup field matching official names and Uzbek equivalents. Keep the English name prominent so the student can recognize it on a university form. [Glossary](../app/glossary/page.tsx)

## What to preserve

- The homepage pairs a direct promise with one conspicuous “Qayerdan boşlayman?” action. Both the explanation and the action fit on the 390 px phone screen. The start page’s first-person headings, including “Maktabni bitiryapman” and “Qabul taklifini oldim”, let students recognize their situation quickly.
- The text labels “Rasmiy maʼlumot”, “Bizning izoh”, and “Talaba tajribasi” explain whose claim the student is reading. Keep those labels as the boxes become easier to scan. On the Poland documents page, distinct underlined sources next to the apostille guidance make the claim easy to follow up.
- Tapping the dotted “Tuition fee” term opened a short Uzbek definition over the Latvia money page without losing my place. The mobile contents link also landed on “Kontrakt narxlari” with the heading visible. On desktop, the first Tab exposed the skip link with a visible outline, and the search shortcut focused its input.

**Review scope.** This was a browser walkthrough of the local working tree on 14 November 2026. I inspected the homepage, start and comparison pages, country directory, examples from all three country guides, a checklist, university and scholarship listings and detail pages, resources, glossary, and search. Main reading checks used 1440 × 900 and 390 × 844 CSS pixels, with spot checks at 768, 1024, and 320 px widths. The priorities reflect observed interface behavior and editorial judgment. Student comprehension and the accuracy of admissions, visa, and financial requirements were outside this review.
