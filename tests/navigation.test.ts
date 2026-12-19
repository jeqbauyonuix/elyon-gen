import assert from "node:assert/strict";
import test from "node:test";
import { activeSection } from "../lib/navigation.ts";

test("portrait tablet anchors stay active even when the last two share a scroll position", () => {
  const layout = {
    width: 820,
    height: 1180,
    header: 71,
    scrollHeight: 2561,
    sections: [
      { id: "home", top: 0 },
      { id: "services", top: 514 },
      { id: "equipment", top: 814 },
      { id: "about", top: 1223 },
      { id: "gallery", top: 1508 },
      { id: "contact", top: 2341 },
    ],
  };
  assert.equal(activeSection(layout, 444, "#services"), "services");
  assert.equal(activeSection(layout, 1152, "#about"), "about");
  assert.equal(activeSection(layout, 1381, "#gallery"), "gallery");
  assert.equal(activeSection(layout, 1381, "#contact"), "contact");
  assert.equal(activeSection(layout, 1381, "#services"), "contact");
});
