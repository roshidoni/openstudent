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
export function getHeadingSections(source: string) {
  const slugger = new GithubSlugger();
  const headings: (PageHeading & { start: number; bodyStart: number })[] = [];
  let offset = 0;
  let inFence = false;

  for (const line of source.split("\n")) {
    const start = offset;
    offset += line.length + 1;
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const text = headingText(match[2]);
    const id = slugger.slug(text);
    if (match[1].length === 2) headings.push({ id, text, start, bodyStart: offset });
  }

  return headings.map(({ id, text, bodyStart }, index) => ({
    id, text, body: source.slice(bodyStart, headings[index + 1]?.start),
  }));
}

export function getPageHeadings(source: string): PageHeading[] {
  return getHeadingSections(source).map(({ id, text }) => ({ id, text }));
}
