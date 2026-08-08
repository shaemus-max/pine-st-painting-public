import { Children, isValidElement, type ReactNode } from "react";

/**
 * Flatten a ReactNode to its visible text.
 *
 * FAQ answers in CategorizedFAQ are typed as ReactNode and several are JSX
 * fragments containing <Link> elements, so they cannot be serialized directly
 * into JSON-LD. This recovers exactly the text a reader sees, which is what
 * Google's structured-data policy requires the markup to match.
 */
export function reactNodeToText(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") {
    return "";
  }
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(reactNodeToText).join("");
  }
  if (isValidElement(node)) {
    const { children } = node.props as { children?: ReactNode };
    return Children.toArray(children).map(reactNodeToText).join("");
  }
  return "";
}
