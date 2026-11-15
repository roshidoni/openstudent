import GithubSlugger from "github-slugger";

export type PageHeading = {
  id: string;
  text: string;
};

function headingText(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`~]/g, "")
    .trim();
}

/**
 * Level-2 headings of an MDX document, with the same ids `rehype-slug`
 * assigns. Every heading level goes through one slugger so duplicate
 * suffixes (`-1`, `-2`) match the rendered page.
 */
export function getPageHeadings(source: string): PageHeading[] {
  const slugger = new GithubSlugger();
  const headings: PageHeading[] = [];
  let inFence = false;

  for (const line of source.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const text = headingText(match[2]);
    const id = slugger.slug(text);
    if (match[1].length === 2) headings.push({ id, text });
  }

  return headings;
}
