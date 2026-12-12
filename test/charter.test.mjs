// ha-* charter: no filled button (tabs as underlined text, round icon buttons with an outline on a see-through face,
// frosted buttons only on the banner) and the flight detail popup at the top of the card.
import assert from "node:assert/strict";
import { test } from "node:test";
import { source } from "./source.mjs";

// The declarations of a CSS rule of the cards' styles, by its exact selector.
const rule = (sel) => source.match(new RegExp(`(?:^|[}\\s])${sel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} \\{([^}]*)\\}`))?.[1] ?? "";

test("charter: no filled button", () => {
  for (const sel of [".tab", '.tab[aria-selected="true"]', ".close", ".zoom.plain"]) {
    assert.ok(rule(sel), `${sel} is styled`);
    assert.doesNotMatch(rule(sel).replace(/background: none;?/, ""), /background/, sel);
  }
  assert.match(rule('.tab[aria-selected="true"]'), /border-bottom-color: var\(--fb-accent\)/);
  assert.match(rule(".close"), /box-shadow: inset 0 0 0 1px/);
});

test("charter: the popup at the top of the card", () => {
  assert.match(rule(".backdrop"), /align-items: flex-start/);
});
