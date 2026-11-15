import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { getPage } from "@/lib/content";

export function generateMetadata(): Metadata {
  const page = getPage("start");
  return {
    title: page?.frontmatter.title,
    description: page?.frontmatter.description,
    alternates: { canonical: "/start" },
  };
}

export default function StartPage() {
  return <ContentPage slug="start" />;
}
