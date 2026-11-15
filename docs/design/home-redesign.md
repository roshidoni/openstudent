# Open Student home page redesign

The home page now introduces the independent study-abroad guides in Uzbek, brings the complete Latvia guide into view, and lets readers open a chapter description before following its link. Published countries remain driven by `lib/content.ts`; the current checkout includes Latvia and Poland.

## Direction and idea

**The printed annual**, seed **724066890**, with the **Sheet and biro** palette and the existing Figtree family. The composition uses a photographic masthead, an editorial column at roughly 42% of the page width, an unequal photographic band, a stepped process, source-policy columns, an inverted contribution section and an oversized closing wordmark.

On this page, **Open Student's complete, labelled Latvia guide** becomes **an open editorial contents page connecting applicants from Uzbekistan directly to the chapter they need**.

The live element is a native chapter disclosure list. It reads actual chapter labels and descriptions from MDX. Space and Enter open it; it works without JavaScript. The rest of the chapter links remain directly available.

Two section redraws were necessary:

- **Showcase:** “Two giant words compared” became “Band of unequal panels.” There was no honest comparative pair to show; destination photographs fit the real content.
- **Process:** “Many into one” became “Lines that step across.” The product explains a written application sequence rather than reducing multiple inputs into an output.

House-rule adaptations keep the supporting sentence under the title, omit decorative print furniture, and size the closing fields to their actual content. The existing search and mobile navigation remain available. Motion uses CSS, respects reduced motion, and leaves a readable fallback.

## Verification

The final gate ran against the optimized production build, served locally on port 3002. All seven inspector screenshots were opened, covering the folds and complete page sheets at 1440, 768 and 390 pixels. A full reduced-motion phone capture was also inspected.

| Measurement | Before | After |
| --- | --- | --- |
| Inspector failures | 5 | 0 |
| Inspector warnings | 4 | 1 |
| Headline, desktop | 48px | 90.7px |
| Headline, phone | 36px | 42.9px |
| Hero headline lines | 2 at every width | 2 at every width |
| Pictures | 2 | 5 placements, 4 distinct photographs |
| Hero media coverage | 19% | 38% |
| Moving elements, desktop | 10 | 35 |
| Visible reading copy | English | Uzbek |

The remaining warning is the lack of video. A search for Riga footage returned construction clips, an advertisement and unrelated subjects. A quiet scroll-linked photograph supplies the moving image instead.

Other checks completed:

- `bun run build`: all 60 pages generated successfully; TypeScript passed.
- Source design lint: 0 failures, 0 warnings for the new home-page files.
- React Doctor: 100/100, no issues in changed files.
- All 19 distinct local home-page destinations returned HTTP 200.
- Native disclosures: Space and Enter activation, exclusive opening and no-JavaScript behavior checked.
- Mobile menu opening, search opening, real search results for “apostil,” and Escape closing checked.
- Primary guide navigation and switching back to the existing guide footer checked.
- All four photo credits available through the footer disclosure.
- Reduced motion leaves the page readable with its final layout.
- A 320px phone check found no horizontal overflow.
- No browser runtime exceptions in the interaction checks.
- No test files were created.

## Final visual critique

**Design 7.8 · Usability 8.5 · Creativity 7.0 · Content 8.0 → 7.9/10 weighted.**

The first screen makes the subject and action clear. The fixed column, changing section geometry, full-ink text and real Latvia photographs give the page coherence. Creativity is held at 7 because the editorial contents-page approach is established. The remaining visual limitation is the mixed age and sharpness of the archival photographs. A future set of original student photographs would make the page more personal. The phone footer is long because it retains the existing destinations.

## Image credits

The image originals are served from `public/images/home/`. Source and licence metadata is retained in `public/images/home/credits.json`. Every title, author, licence and source link is also available in the home footer under **Suratlar va litsenziyalar**.

| Title | Creator | Licence | Source | Placement |
| --- | --- | --- | --- | --- |
| Birds eye view of Riga | Bernt Rostad | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [Flickr source](https://www.flickr.com/photos/67975030@N00/9567665459) | First gallery panel |
| Riga Panorama | Benjamin Snyder | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) | [Wikimedia Commons source](https://commons.wikimedia.org/wiki/File:Riga_Panorama.jpg) | Fourth gallery panel |
| Universidad de Letonia, Riga, Letonia, 2012-08-07, DD 02 | Diego Delso | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Wikimedia Commons source](https://commons.wikimedia.org/wiki/File:Universidad_de_Letonia,_Riga,_Letonia,_2012-08-07,_DD_02.JPG) | Hero and second gallery panel |
| Riga Technical University dormitory, Olaines Street 4 | Андрей Романенко | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Wikimedia Commons source](https://commons.wikimedia.org/wiki/File:Riga_Technical_University_dormitory,_Olaines_Street_4.jpg) | Third gallery panel |

No dealt stock photographs, generated images, drawings standing in for photography, clips, fabricated testimonials, invented statistics or sample content were used. No content requires a placeholder replacement before launch.
