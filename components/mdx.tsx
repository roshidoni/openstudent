import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentPropsWithoutRef } from "react";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { Experience, Guidance, Official } from "./callouts";
import { ContactOptions } from "./contact-options";
import { Sources } from "./sources";
import { Term } from "./term";

import { MdxTable } from "./mdx-table";

import { PrintGuide } from "./print-guide";
import { BudgetWorksheet } from "./budget-worksheet";

function SectionHeading(props: ComponentPropsWithoutRef<"h2">) {
  return <h2 {...props} tabIndex={-1} />;
}

function GuideLead({ children }: ComponentPropsWithoutRef<"span">) {
  return <span className="guide-lead">{children}</span>;
}

function AmountTable({ children }: ComponentPropsWithoutRef<"div">) {
  return <div className="amount-table">{children}</div>;
}

const components = {
  h2: SectionHeading,
  table: MdxTable,
  GuideLead,
  AmountTable,
  PrintGuide,
  BudgetWorksheet,
  ContactOptions,
  Official,
  Guidance,
  Experience,
  Sources,
  Term,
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
