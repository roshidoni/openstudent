import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { getPage } from "@/lib/content";

export function generateMetadata(): Metadata {
  const page = getPage("resources");
  return {
    title: page?.frontmatter.title,
    description: page?.frontmatter.description,
    alternates: { canonical: "/resources" },
  };
}

export default function ResourcesPage() {
  return <ContentPage slug="resources" />;
}
