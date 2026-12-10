// Geometry and labels shared by the site's SVG diagrams (src/components/diagrams/).

/** The languages every diagram carries labels for. */
export const LANGS = Object.freeze(["en", "it"]);

/** The length of an arrowhead, in viewBox units. */
export const HEAD = 11;

/**
 * The language of the page a diagram is rendered in, from Starlight's route; English when there is none.
 * @param {{ starlightRoute?: { lang?: string } } | undefined} locals
 * @returns {"en" | "it"}
 */
export function pageLang(locals) {
  const lang = locals?.starlightRoute?.lang ?? "en";
  return lang.startsWith("it") ? "it" : "en";
}

/**
 * The labels of one language. Fails when a language lacks a key the English labels have, so that a
 * diagram never shows a missing label in one language only.
 * @template {Record<string, unknown>} T
 * @param {{ en: T, it: T }} labels
 * @param {string} lang
 * @returns {T}
 */
export function pick(labels, lang) {
  for (const other of LANGS) {
    if (!labels[other]) throw new Error(`diagram labels: no "${other}" labels`);
    const missing = Object.keys(labels.en).filter((key) => !(key in labels[other]));
    if (missing.length > 0) throw new Error(`diagram labels: "${other}" lacks ${missing.join(", ")}`);
  }
  if (!LANGS.includes(lang)) throw new Error(`diagram labels: unknown language "${lang}"`);
  return labels[lang];
}

/**
 * A polyline that ends in an arrowhead: the path of the line, stopped at the base of the head, and the
 * head as a closed triangle pointing along the last segment.
 * @param {ReadonlyArray<readonly [number, number]>} points at least two points
 * @param {number} [head]
 * @returns {{ line: string, head: string }}
 */
export function arrow(points, head = HEAD) {
  if (points.length < 2) throw new Error("arrow: two points at least");
  const [x1, y1] = points[points.length - 2];
  const [x2, y2] = points[points.length - 1];
  const length = Math.hypot(x2 - x1, y2 - y1);
  if (length <= head) throw new Error("arrow: the last segment is shorter than its head");
  const ux = (x2 - x1) / length;
  const uy = (y2 - y1) / length;
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const half = head * 0.55;
  const body = [...points.slice(0, -1), [bx, by]];
  return {
    line: body.map(([x, y], i) => `${i === 0 ? "M" : "L"}${round(x)} ${round(y)}`).join(" "),
    head: `M${round(x2)} ${round(y2)} L${round(bx - uy * half)} ${round(by + ux * half)} L${round(bx + uy * half)} ${round(by - ux * half)} Z`,
  };
}

/**
 * Points evenly spaced on a circle, the first at the top, clockwise.
 * @param {number} count
 * @param {number} cx
 * @param {number} cy
 * @param {number} r
 * @returns {Array<{ x: number, y: number, angle: number }>} angle in radians from the top, clockwise
 */
export function ring(count, cx, cy, r) {
  return Array.from({ length: count }, (_, i) => {
    const angle = (2 * Math.PI * i) / count;
    return { x: round(cx + r * Math.sin(angle)), y: round(cy - r * Math.cos(angle)), angle };
  });
}

/**
 * An arc of a circle from one angle to another, clockwise, as a path.
 * @param {number} cx
 * @param {number} cy
 * @param {number} r
 * @param {number} from radians from the top, clockwise
 * @param {number} to radians from the top, clockwise, greater than from
 */
export function arc(cx, cy, r, from, to) {
  const at = (a) => [round(cx + r * Math.sin(a)), round(cy - r * Math.cos(a))];
  const [x1, y1] = at(from);
  const [x2, y2] = at(to);
  const large = to - from > Math.PI ? 1 : 0;
  // A clockwise path at angle t moves along (cos t, sin t): that is the direction of its end.
  return { d: `M${x1} ${y1} A${r} ${r} 0 ${large} 1 ${x2} ${y2}`, end: [x2, y2], tangent: to };
}

/**
 * The arrowhead at the end of a clockwise arc, pointing along the circle.
 * @param {number} x
 * @param {number} y
 * @param {number} angle the arc's end, in radians from the top, clockwise (the arc's `tangent`)
 * @param {number} [head]
 */
export function arcHead(x, y, angle, head = HEAD) {
  const ux = Math.cos(angle);
  const uy = Math.sin(angle);
  return arrow([[x - ux * head * 2, y - uy * head * 2], [x, y]], head).head;
}

function round(value) {
  return Math.round(value * 100) / 100;
}
