import { Children, isValidElement, cloneElement, type ReactNode, type ReactElement } from "react";

type CellProps = { children?: ReactNode; "data-label"?: string };

function plainText(node: ReactNode): string {
  return Children.toArray(node).map((child) => {
    if (typeof child === "string" || typeof child === "number") return String(child);
    return isValidElement<CellProps>(child) ? plainText(child.props.children) : "";
  }).join("");
}

/** Keep one accessible table, with column labels repeated beside values on phones. */
export function MdxTable({ children }: { children?: ReactNode }) {
  const sections = Children.toArray(children);
  const head = sections.find((node) => isValidElement(node) && node.type === "thead") as ReactElement<CellProps> | undefined;
  const row = head && Children.toArray(head.props.children).find(isValidElement) as ReactElement<CellProps> | undefined;
  const labels = row ? Children.toArray(row.props.children).map(plainText) : [];

  return (
    <table role="table" className="reading-table" data-columns={labels.length}>
      {sections.map((section) => {
        if (!isValidElement<CellProps>(section) || section.type !== "tbody") return section;
        return cloneElement(section, {}, Children.map(section.props.children, (row) => {
          if (!isValidElement<CellProps>(row)) return row;
          return cloneElement(row, {}, Children.map(row.props.children, (cell, index) => {
            if (!isValidElement<CellProps>(cell)) return cell;
            return cloneElement(cell, { "data-label": labels[index] });
          }));
        }));
      })}
    </table>
  );
}
