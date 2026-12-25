# Writing for OpenStudent

Always write the platform name as **OpenStudent**, with no space and a capital O and S.

Assume the student has chosen their field of study and university. They may still need to apply. Start with checking admission requirements and deadlines, preparing documents, and submitting the application. Leave university searches and advice on choosing a major or university out of the guides.

Write all reader-facing text in Uzbek, using the Latin alphabet. Picture one student figuring out how to study abroad. Address them as “siz” and explain the next step the way an Uzbek-speaking fellow student would. A specific instruction like “Avval universitet saytida ariza topşiriş muddatini tekşiring” is friendly on its own. Skip pep talks and promotional introductions.

When translating, read the whole passage, then explain it in your own Uzbek. Use everyday verbs and the word order you would use aloud. Keep the details that affect a student's decision, especially who a rule applies to and whether a step is required or optional.

## Uzbek spelling

Use these spellings in Uzbek copy, including headings, navigation, and form labels.

| Previous spelling | OpenStudent spelling | Example |
| --- | --- | --- |
| o' | ö | o'qish → öqiş |
| g' | ğ | sug'urta → suğurta |
| sh | ş | shahar → şahar |
| ch | ç | chipta → çipta |

Apply the same rule to apostrophe variants such as oʻ and gʻ. Preserve capitalization (Oʻzbekiston → Özbekiston). Keep other apostrophes, as in maʼlumot. Copy official foreign-language terms, URLs, and reference codes exactly as written.

## Choosing which terms to translate

Use the familiar Uzbek word for everyday concepts. For example, write “ariza topşiring” for “submit an application.” Keep the English wording when a student will need to recognize it on a form, find it on an official website, or ask for a document by name.

In MDX, mark the first use of an unfamiliar term in the body of each page with the existing glossary component, for example `<Term>temporary residence permit</Term>`. Give the term a short, plain Uzbek definition in the [term data](../content/glossary.json) so readers can open the explanation as they read. Follow the [MDX authoring guide](../CONTRIBUTING.md) for matching terms and aliases. Use lowercase for common terms in the text and tooltip title, as in `<Term>application fee</Term>`. Preserve the spelling and capitalization of official names, abbreviations and menu labels. Keep Uzbek suffixes outside the tooltip, as in `<Term>transcript</Term>ni`. Put links on the related action or document so the tooltip and link remain separate.

Use one tooltip per concept per page, including aliases. For Latvia, use `<Term id="aic">Academic Information Centre (AIC)</Term>` and `<Term id="pmlp">Latviya migratsiya idorasi (PMLP)</Term>` on first mention. Use “AIC” and “PMLP / OCMA” afterwards. For other terms, use a natural short form such as “ruxsatnoma” where the reference is unambiguous.
