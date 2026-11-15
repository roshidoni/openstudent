import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { Experience, Guidance, Official } from "./callouts";
import { ContactOptions } from "./contact-options";
import { Sources } from "./sources";
import { Term } from "./term";
import { VfsInvalidInputs } from "./vfs-invalid-inputs";

import { MdxTable } from "./mdx-table";

import { PrintGuide } from "./print-guide";

const components = {
  table: MdxTable,
  PrintGuide,
  ContactOptions,
  Official,
  Guidance,
  Experience,
  Sources,
  Term,
  VfsInvalidInputs,
};

export function Mdx({ source }: { source: string }) {
  return (
    <div className="prose reading-content max-w-none sm:text-lg prose-headings:scroll-mt-24 prose-h2:mt-12 prose-h2:text-2xl prose-h3:mt-8 prose-h3:text-lg prose-table:text-sm">
      <MDXRemote
        source={source}
        components={components}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [rehypeSlug],
          },
        }}
      />
    </div>
  );
}
