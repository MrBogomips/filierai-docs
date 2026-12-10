import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { arc, arcHead, arrow, pageLang, pick, ring } from "./diagram.mjs";

describe("pageLang", () => {
  it("reads the language of Starlight's route", () => {
    assert.equal(pageLang({ starlightRoute: { lang: "it" } }), "it");
    assert.equal(pageLang({ starlightRoute: { lang: "en" } }), "en");
  });
  it("falls back to English without a route", () => {
    assert.equal(pageLang(undefined), "en");
    assert.equal(pageLang({}), "en");
  });
});

describe("pick", () => {
  const labels = { en: { a: "A", b: "B" }, it: { a: "A it", b: "B it" } };
  it("returns the labels of the language", () => {
    assert.equal(pick(labels, "it").a, "A it");
    assert.equal(pick(labels, "en").b, "B");
  });
  it("fails when a language lacks a key", () => {
    assert.throws(() => pick({ en: { a: "A", b: "B" }, it: { a: "A" } }, "en"), /"it" lacks b/);
  });
  it("fails on a language with no labels or an unknown language", () => {
    assert.throws(() => pick({ en: { a: "A" } }, "en"), /no "it" labels/);
    assert.throws(() => pick(labels, "fr"), /unknown language/);
  });
});

describe("arrow", () => {
  it("stops the line at the base of the head and points the head along the last segment", () => {
    const { line, head } = arrow([[0, 0], [0, 50], [100, 50]], 10);
    assert.equal(line, "M0 0 L0 50 L90 50");
    assert.match(head, /^M100 50 L90 /);
  });
  it("refuses a single point or a last segment shorter than the head", () => {
    assert.throws(() => arrow([[0, 0]]), /two points/);
    assert.throws(() => arrow([[0, 0], [5, 0]], 10), /shorter than its head/);
  });
});

describe("ring", () => {
  it("starts at the top and goes clockwise", () => {
    const [top, right] = ring(4, 100, 100, 50);
    assert.deepEqual([top.x, top.y], [100, 50]);
    assert.deepEqual([right.x, right.y], [150, 100]);
  });
});

describe("arc", () => {
  it("draws a quarter clockwise from the top", () => {
    const { d, end } = arc(100, 100, 50, 0, Math.PI / 2);
    assert.equal(d, "M100 50 A50 50 0 0 1 150 100");
    assert.deepEqual(end, [150, 100]);
  });
  it("uses the large-arc flag beyond half a circle", () => {
    assert.match(arc(0, 0, 10, 0, 1.5 * Math.PI).d, / 0 1 1 /);
  });
  it("points the head of a clockwise arc downwards at the right of the circle", () => {
    const { end, tangent } = arc(100, 100, 50, 0, Math.PI / 2);
    assert.equal(arcHead(end[0], end[1], tangent, 10), "M150 100 L144.5 90 L155.5 90 Z");
  });
});
