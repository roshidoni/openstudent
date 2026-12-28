import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { getStartContent } from "./start-content";
import { Recap } from "./recap";
import styles from "./start-shell.module.css";

export function generateMetadata(): Metadata {
  const page = getPage("start");
  return {
    title: page?.frontmatter.title,
    description: page?.frontmatter.description,
    alternates: { canonical: "/start" },
  };
}

export default function StartPage() {
  const { countries, stages } = getStartContent();
  return <div className={styles.page}>
    <Recap countries={countries} stages={stages} />
  </div>;
}
