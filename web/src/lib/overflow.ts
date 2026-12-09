/**
 * Finds what sticks out past the right or left edge of the screen.
 *
 * A page whose scrollWidth is wider than the window scrolls sideways, which on a
 * phone reads as broken. This is the same check the responsive audit runs in a
 * real browser, kept here as a pure function over a document so it can be tested
 * and reused. It ignores fixed elements and anything inside an ancestor that
 * clips or scrolls horizontally within the screen, because those never widen the
 * page.
 */
export interface OverflowReport {
  viewportWidth: number;
  scrollWidth: number;
  pageOverflows: boolean;
  offenders: string[];
}

type Win = Pick<Window, "innerWidth" | "getComputedStyle">;

const label = (el: Element): string => {
  const cls =
    typeof el.className === "string" ? el.className.trim().split(/\s+/).slice(0, 2).join(".") : "";
  return el.tagName.toLowerCase() + (cls ? "." + cls : "");
};

export function findOverflow(doc: Document, win: Win, tolerance = 1): OverflowReport {
  const viewportWidth = win.innerWidth;
  const scrollWidth = doc.documentElement.scrollWidth;
  const offenders: string[] = [];
  const scrolls = /(hidden|clip|auto|scroll)/;

  doc.querySelectorAll("body *").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    if (win.getComputedStyle(el).position === "fixed") return;
    if (rect.right <= viewportWidth + tolerance && rect.left >= -tolerance) return;
    for (let p = el.parentElement; p && p !== doc.body; p = p.parentElement) {
      if (!scrolls.test(win.getComputedStyle(p).overflowX)) continue;
      const pr = p.getBoundingClientRect();
      if (pr.right <= viewportWidth + tolerance && pr.left >= -tolerance) return;
    }
    offenders.push(`${label(el)} ${Math.round(rect.left)}..${Math.round(rect.right)}`);
  });

  return {
    viewportWidth,
    scrollWidth,
    pageOverflows: scrollWidth > viewportWidth + tolerance,
    offenders,
  };
}
