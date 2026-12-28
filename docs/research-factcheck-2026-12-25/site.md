# Shared pages, navigation and site claims

Reviewed 25 December 2026 against the local public version, including work already present in the homepage and search files. Operational statements describe the checked implementation. A deployed environment may differ.

## What the visitor sees

| Area | Finding and evidence |
| --- | --- |
| [Homepage](../../app/page.tsx), [site metadata and navigation](../../lib/site.ts), [country directory](../../app/countries/page.tsx) | The description matches the available Uzbek guides to applying, visas and living costs. [The content loader](../../lib/content.ts) returns Latvia, Malaysia and Poland, each with a country page and nine sections. Directory counts and chapter names come from these records. No visible fee or sign-in barrier to reading was found. |
| [Scholarship directory](../../app/scholarships/page.tsx), country cards and search | Three Latvia-related entries and one Polish entry are listed individually. Malaysia’s country chapter is the fallback. Funding type, scope and application year were checked with the detail pages. [Search](../../lib/search-index.ts) uses the same content. Its contact keywords now respect the same configuration as [the contact links](../../components/contact-options.tsx). |
| [About](../../content/pages/about.mdx), methodology | The scope matches the guides. [Country pages](../../components/guide-layout.tsx) and [scholarship entries](../../components/entry-page.tsx) expose the review date and [source list](../../components/freshness.tsx). The [general page layout](../../components/content-page.tsx) can suppress that information. Reworded the claim about every page and every citation’s position. The five-minute document and half-day search are rhetorical illustrations. |
| Founder and future commitments | The consultancy story is explicitly personal experience. The one-person team, current revenue, editorial independence and intention to keep access free are the publisher’s statements. The site supports the present free-access claim. Private finances, past events, staffing and future conduct cannot be independently established from this repository. No admission or visa guarantee is made. |
| [Contribute](../../app/contribute/page.tsx), [form](../../components/report-form.tsx), [server action](../../app/actions/report.ts) | Guide reports receive the page title. The standalone form asks for the contributor’s details about the issue. Submission depends on the configured handler. No report, message, personal information or application was sent, and inbox delivery was not tested. |
| Link previews | The [root metadata](../../app/layout.tsx) assigned the homepage URL, title and description to six general pages. Each now uses its own canonical path, title and description. The local build includes the shared image. |
| Country symbols | The small identification icons use [Latvia’s 2–1–2 red, white and red bands](https://www.president.lv/en/national-symbols), [Poland’s white above red](https://www.gov.pl/attachment/a1e1a7c9-08b2-47fa-8c2b-df222eeab4c9#page=4) and [Malaysia’s fourteen stripes, crescent and star](https://www.malaysia.gov.my/en/government/kenali-malaysia/flag-of-malaysia). They are UI icons, with no assertion of full-size flag dimensions. |

## Photographs and alt text

The four files in [the homepage photo list](../../app/page.tsx) were compared with local images and the [credit records](../../public/images/home/). The descriptive captions identify the following subjects.

- [University of Latvia, Riga](https://commons.wikimedia.org/wiki/File:Universidad_de_Letonia,_Riga,_Letonia,_2012-08-07,_DD_02.JPG) shows an arched entrance.
- [Warsaw University Library exterior](https://commons.wikimedia.org/wiki/Category:Exterior_of_the_Building_of_the_University_Library_in_Warsaw) includes the credited *Warsaw University Library 2010 02* photograph. The [library’s description](https://www.buw.uw.edu.pl/o-nas/o-bibliotece/budynek-i-ogrod/) supports the reference to green patinated copper.
- [RTU student residence](https://commons.wikimedia.org/wiki/File:Riga_Technical_University_dormitory,_Olaines_Street_4.jpg) is on Olaines Street.
- [Universiti Malaya, Cyberjaya](https://commons.wikimedia.org/wiki/File:Bangunan_Cyberview_23_Universiti_Malaya_Cyberjaya_Campus_main_entrance_%28250423%29.jpg) shows the campus entrance. It makes no claim that all UM courses take place there.

The social preview describes two students looking over a river towards a city. No particular city or real individuals are identified. Decorative guide artwork has no factual caption.

## Start page

All four [stage labels](../../content/pages/start.mdx) lead to [country-specific next steps](../../app/start/start-content.tsx). These are suggestions. The following mapping was checked against the destination text.

| Stage | Latvia | Malaysia | Poland |
| --- | --- | --- | --- |
| Chosen a university | University documents | University documents | University documents |
| Submitted an application | Recognition and timing | Check submission confirmation | Check whether an exam applies and when results come out |
| Received an offer | Start at the visa introduction, which explains both filing orders | Approval and travel steps | Verify the admission letter |
| Received a visa | Transport and ticketing | Plan airport transport | Confirm accommodation key collection |

The Latvia offer step deliberately opens the whole introduction. The old topic text no longer named a heading, and linking only to a visa section could skip the residence-permit-first route. The Poland prompt no longer presumes an entrance exam. The Malaysia arrival prompt allows independent travel as [UM recommends](https://study.um.edu.my/international-student). [The stage selector](../../app/start/recap.tsx) reads country and stage fragments as interactive state.

## Official resources

[The resource page](../../content/pages/resources.mdx) was checked for the purpose, institution and applicability of each destination.

| Country | Verified remit and limitations |
| --- | --- |
| Latvia | [Study in Latvia](https://www.studyinlatvia.lv/faq/the-admissions-and-application-process) covers institution-specific admission, [PMLP](https://www.pmlp.gov.lv/en/necessary-subsistence-0) covers residence funds, [section 27](https://likumi.lv/ta/id/370622-imigracijas-likums#p27) covers permit duration, [AIC](https://aic.lv/en/recognition-of-foreign-diplomas/academic-recognition-of-foreign-credentials-in-latvia/) evaluates credentials, [VIAA](https://www.viaa.gov.lv/en/latvian-state-scholarships) administers scholarships and [Live in Latvia](https://livelatvia.lv/) provides settlement guidance. |
| Tashkent routing | Under *Embassy of Latvia to Uzbekistan*, [the ministry](https://www.mfa.gov.lv/en/latvias-embassies-and-consulates) gives the consular email, appointment instructions, four details to include with questions, and a [VFS booking link](https://visa.vfsglobal.com/uzb/en/lva/book-an-appointment). [VFS’s national visa section](https://visa.vfsglobal.com/one-pager/Latvia/Uzbekistan/english/index.html) directs non-work applicants to the embassy. The shared page discloses that discrepancy. The old [study checklist](https://www2.mfa.gov.lv/en/uzbekistan/entry-into-schengen/how-to-apply-for-studies) redirected to a [temporary outage notice](https://www.mfa.gov.lv/lv/jaunums/latvijas-vestniecibu-un-parstavniecibu-majaslapas-uz-laiku-nebus-pieejamas). |
| Poland | [Study in Poland](https://study.gov.pl/how-to-apply) covers applications. NAWA has distinct [school](https://nawa.gov.pl/en/recognition/how-to-obtain-a-recognition-statement/secondary-school-certificate), [degree](https://nawa.gov.pl/en/recognition/how-to-obtain-a-recognition-statement/diploma-of-higher-education) and [funding](https://nawa.gov.pl/en/students/foreign-students) pages. The [Tashkent consulate](https://www.gov.pl/web/uzbekistan/studia-wyzsze) gives study visa instructions. |
| Malaysia | [MQR](https://www2.mqa.gov.my/Mqr/English/ecarianakr.cfm) checks full accreditation at the stated location and [PASP](https://www2.mqa.gov.my/pasp/en/indexEN.cfm) checks provisional status. [UM admissions](https://umacademic.um.edu.my/admissions) links to the portal and [UM publishes dates separately](https://study.um.edu.my/how-to-apply). [Immigration](https://www.imi.gov.my/index.php/en/main-services/pass/student-pass/) owns Student Pass requirements. |
| Europe | [Erasmus+](https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/studying-abroad) explains institutional exchange. [ENIC-NARIC](https://www.enic-naric.net/) provides recognition information through national centres. |
