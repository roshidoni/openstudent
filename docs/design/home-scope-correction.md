# Home page scope and layout correction

The home page now introduces Open Student as a free guide to studying abroad independently. Latvia and Poland are the currently published guides, with equal visibility. Additional public country folders flow into the index, planning links and source links automatically.

## What changed

- The hero explains the whole project and links to `/countries`.
- The Latvia-specific masthead and featured guide were replaced by a general typographic opening and a native, expandable country index. Both guides expose their actual eight chapters.
- Parallel planning topics cover programmes, funding, documents/visas and daily life. They are explicitly editorial guidance, linked to each country's own details; there is no universal visa sequence.
- Official sources are reached through each country's guide. The homepage no longer presents Latvia's immigration authority as the project's sole source.
- Two campus photos per country replace the Riga-only image band. Exact places are captioned, with credits available in the footer.
- The phone layout places both country choices before the photo collection. The footer closes with the project name, with consistent Uzbek country names.

## Direction and idea

Type and nothing else, seed **1420231034**. Figtree, white/black surfaces and the existing blue action remain.

On this page, Open Student's promise of independent decisions becomes a large direct statement and an open guide index. The live element is the native country disclosure: each opens the real chapter navigation, works with Enter/Space, and requires no client script.

Hero redraws were constrained by the real explanatory headline: the initial two-ink composition needed a very short statement, the waterline split text across grounds, and the cropped single word could not explain study abroad. The final composition follows the direction's full-width two-line statement, with the house rules taking priority over clipping and detaching support. The initial 10–40-row list was replaced with active-list geometry for two countries, using disclosures rather than hover-only interaction. A decorative menu with prices was replaced by poster-scale planning topics. The generic process staircase was removed because countries do not share a single immigration sequence. No drawn substitutes, generated images, sample universities, or fictional coverage were added.

## Verification

| Check | Before | Final |
| --- | --- | --- |
| Render inspector | 0 failures, 1 warning | 0 failures, 2 documented warnings |
| Headline at 1440 / 768 / 390 | 2 / 2 / 2 lines | 2 / 2 / 2 lines |
| Approximate page length | 6 screens | 4.9 screens |
| Photography | 5 image instances, all Latvia | 4 photographs, two per country |
| Main destination | Latvia guide | All country guides |

The final check ran against the production build at 1440, 768 and 390 pixels. All seven screenshot sheets were opened. `bun run build` and source lint pass. React Doctor: **100/100**, no issues. All **29 internal homepage destinations** returned 200 and both About fragments exist. No test files were created.

Manual browser checks covered both country disclosures, Enter/Space toggling, Tab focus into the open guide, blue keyboard focus, the mobile menu, search opening/closing and focus return. All four images load, there is no horizontal overflow, and reduced-motion mode removes all home animations. The 768px contribution button remains one line; mobile actions are 56px high and 350px wide at a 390px viewport.

Two render warnings remain defensible. The actual outer frame has equal padding (32.112px at 1440px and 20px at tablet/phone); the text-bound heuristic measures the plus sign's inset inside the disclosure. A footage search found a Lego model, unrelated library walk and long promotional clip, none suitable for the current guides. The actual photographs have subtle movement with a reduced-motion fallback.

Final visual critique: **design 7.7, usability 8.5, creativity 7.0, content 8.3; weighted 7.86/10**. The main limitation is architectural rather than student-created photography; the idea remains a known handbook approach. Round notes and inspector output are in `.taste-skill/home-scope/`.

## Photographs and credits

All are downloaded, genuine photographs. No bundled generic stock photographs or drawings stand in for the subject. Source and licence links are also shown in the home footer under “Suratlar va litsenziyalar”. The displayed images remain unaltered files with layout crops.

| Title | Creator | Licence | Source |
| --- | --- | --- | --- |
| Universidad de Letonia, Riga, Letonia, 2012-08-07, DD 02 | Diego Delso | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Universidad_de_Letonia,_Riga,_Letonia,_2012-08-07,_DD_02.JPG) |
| Riga Technical University dormitory, Olaines Street 4 | Андрей Романенко | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Riga_Technical_University_dormitory,_Olaines_Street_4.jpg) |
| Warsaw University Library 2010 02 | Szczebrzeszynski | [public domain](https://creativecommons.org/publicdomain/mark/1.0/) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Warsaw_University_Library_2010_02.jpg) |
| Jagiellonian University 02 | Scotch Mist | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Jagiellonian_University_02.jpg) |

No sample claims need replacement before launch. Photography covers the two current countries; later guides can provide their own images.
