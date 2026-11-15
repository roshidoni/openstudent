import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { getPage } from "@/lib/content";

export function generateMetadata(): Metadata {
  const page = getPage("toolkit");
  return {
    title: page?.frontmatter.title,
    description: page?.frontmatter.description,
    alternates: { canonical: "/start/toolkit" },
  };
}

export default function ToolkitPage() {
  return <ContentPage slug="toolkit" />;
}
