import { isValidElement, type ReactNode } from "react";
import { findGlossaryTerm } from "@/lib/content";
import { TermPopover } from "./term-popover";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return textOf(node.props.children);
  }
  return "";
}

/**
 * Inline glossary explanation for MDX: `<Term>apostille</Term>`, or
 * `<Term id="residence-permit">TRP</Term>` when the text is not a known alias.
 */
export function Term({ id, children }: { id?: string; children: ReactNode }) {
  const key = id ?? textOf(children);
  const term = findGlossaryTerm(key);
  if (!term) {
    throw new Error(
      `Unknown glossary term "${key}". Add it to content/glossary.json or pass the id of an existing term.`,
    );
  }
  return <TermPopover term={term}>{children}</TermPopover>;
}
