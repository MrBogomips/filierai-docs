import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { manifestUrl, mismatch } from "./check-release.mjs";

const pin = { repository: "MrBogomips/filierai", version: "0.3.1", tag: "filierai--v0.3.1" };

describe("check-release", () => {
  it("builds the manifest's URL from the repository and the tag", () => {
    assert.equal(
      manifestUrl(pin),
      "https://raw.githubusercontent.com/MrBogomips/filierai/filierai--v0.3.1/.claude-plugin/plugin.json",
    );
  });

  it("accepts a manifest with the pinned version", () => {
    assert.equal(mismatch(pin, JSON.stringify({ version: "0.3.1" })), null);
  });

  it("reports a manifest with another version, or none", () => {
    assert.match(mismatch(pin, JSON.stringify({ version: "0.3.0" })), /has version 0\.3\.0, the pin has 0\.3\.1/);
    assert.match(mismatch(pin, "{}"), /has version undefined/);
  });

  it("reports a manifest that is not JSON", () => {
    assert.match(mismatch(pin, "<html>"), /is not JSON/);
  });
});
