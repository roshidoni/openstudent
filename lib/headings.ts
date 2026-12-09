import { createProcessor, nodeTypes } from "@mdx-js/mdx";
import { toString } from "hast-util-to-string";
import { toHast } from "mdast-util-to-hast";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";

export type PageHeading = {
  id: string;
  text: string;
};

const parser = createProcessor({ remarkPlugins: [remarkGfm] });
const addHeadingIds = rehypeSlug();

export function getHeadingSections(source: string) {
  const tree = toHast(parser.parse(source), { passThrough: [...nodeTypes] });
  if (tree.type !== "root") return [];
  addHeadingIds(tree);

  const headings: (PageHeading & { start: number; end: number })[] = [];
  visit(tree, (node) => {
    let id: unknown;
    if (node.type === "element" && node.tagName === "h2") {
      id = node.properties.id;
    } else if (
      (node.type === "mdxJsxTextElement" || node.type === "mdxJsxFlowElement") &&
      node.name === "h2"
    ) {
      const attr = node.attributes.find(
        (attribute) => attribute.type === "mdxJsxAttribute" && attribute.name === "id",
      );
      if (attr?.type === "mdxJsxAttribute") id = attr.value;
    } else {
      return;
    }

    const start = node.position?.start.offset;
    const end = node.position?.end.offset;
    if (typeof id === "string" && start !== undefined && end !== undefined) {
      headings.push({ id, text: toString(node), start, end });
    }
  });

  return headings.map(({ id, text, end }, index) => ({
    id, text, body: source.slice(end, headings[index + 1]?.start),
  }));
}

export function getPageHeadings(source: string): PageHeading[] {
  return getHeadingSections(source).map(({ id, text }) => ({ id, text }));
}
