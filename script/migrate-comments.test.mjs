import assert from "node:assert/strict";
import { test } from "node:test";
import { migrate } from "./migrate-comments.mjs";

const all = { on: new Set(["LineLength", "LineLengthCode", "NoHardTabs", "UlStyle"]), own: {} };

test("disable and enable name each rule that is on", () => {
  assert.equal(
    migrate("<!-- markdownlint-disable MD013 -->\nlong\n<!-- markdownlint-enable MD013 -->", all),
    "<!-- vale markdownlint.LineLength = NO --> <!-- vale markdownlint.LineLengthCode = NO -->\nlong\n<!-- vale markdownlint.LineLength = YES --> <!-- vale markdownlint.LineLengthCode = YES -->",
  );
});

test("an alias names the rule, and no rule names the style", () => {
  assert.equal(migrate("<!-- markdownlint-disable no-hard-tabs -->", all), "<!-- vale markdownlint.NoHardTabs = NO -->");
  assert.equal(migrate("<!-- markdownlint-disable -->", all), "<!-- vale markdownlint = NO -->");
});

test("the next line and the same line keep their lines", () => {
  assert.equal(
    migrate("<!-- markdownlint-disable-next-line MD010 -->\na\ttab\nafter", all),
    "<!-- vale markdownlint.NoHardTabs = NO -->\na\ttab <!-- vale markdownlint.NoHardTabs = YES -->\nafter",
  );
  assert.equal(
    migrate("a\ttab <!-- markdownlint-disable-line MD010 -->", all),
    "<!-- vale markdownlint.NoHardTabs = NO --> a\ttab <!-- vale markdownlint.NoHardTabs = YES -->",
  );
});

test("a rule the project extends goes by its own name", () => {
  const mine = { on: new Set(["ProperNames"]), own: { ProperNames: "House.ProperNames" } };
  assert.equal(migrate("<!-- markdownlint-disable MD044 -->", mine), "<!-- vale House.ProperNames = NO -->");
});

test("a comment about a rule that is off is left alone", () => {
  assert.equal(migrate("<!-- markdownlint-disable MD044 -->", all), "<!-- markdownlint-disable MD044 -->");
});
