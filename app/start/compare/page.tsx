import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { getPage } from "@/lib/content";

export function generateMetadata(): Metadata {
  const page = getPage("compare");
  return {
    title: page?.frontmatter.title,
    description: page?.frontmatter.description,
    alternates: { canonical: "/start/compare" },
  };
}

export default function ComparePage() {
  return <ContentPage slug="compare" />;
}
