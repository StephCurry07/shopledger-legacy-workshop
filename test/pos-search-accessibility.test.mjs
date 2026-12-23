import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const html = await readFile(new URL("../public/index.html", import.meta.url), "utf8");

test("POS search input has a programmatic accessible label", () => {
  assert.match(html, /<input\b[^>]*\bid=["']pos-search["']/u);
  assert.match(html, /<label\b[^>]*\bfor=["']pos-search["'][^>]*>\s*Search item, SKU, or HSN\s*<\/label>/u);
});
