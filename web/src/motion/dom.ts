/** The stop function every motion module returns. Calling it twice is harmless. */
export type Stop = () => void;

export const noop: Stop = () => {};

/**
 * Puts elements back to being exactly what the stylesheet says.
 *
 * Anime.js writes inline opacity and transform while it runs. When it finishes,
 * the finished look must come from CSS again, not from leftover inline values, so
 * a hover rule that sets a transform is not fought by one frozen on the element.
 */
export function restore(elements: Iterable<Element>): void {
  for (const element of elements) {
    if (element instanceof HTMLElement || element instanceof SVGElement) {
      element.style.removeProperty("opacity");
      element.style.removeProperty("transform");
    }
  }
}

/** Direct HTML children of a node. */
export function childrenOf(node: Element): HTMLElement[] {
  return Array.from(node.children).filter((c): c is HTMLElement => c instanceof HTMLElement);
}
