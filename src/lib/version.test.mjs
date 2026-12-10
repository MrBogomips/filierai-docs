import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { documentedRelease, pluginVersion } from "./version.mjs";

function pinWith(content) {
  const path = join(mkdtempSync(join(tmpdir(), "filierai-docs-")), "release.json");
  if (content !== undefined) writeFileSync(path, content);
  return path;
}

const pin = (fields) => JSON.stringify({ repository: "MrBogomips/filierai", version: "0.3.1", tag: "filierai--v0.3.1", ...fields });

describe("documentedRelease", () => {
  it("reads the repository, the version and the tag from the pin", () => {
    assert.deepEqual(documentedRelease(pinWith(pin())), {
      repository: "MrBogomips/filierai",
      version: "0.3.1",
      tag: "filierai--v0.3.1",
    });
    assert.equal(pluginVersion(pinWith(pin())), "0.3.1");
  });

  it("fails, naming the file, when the pin is missing", () => {
    assert.throws(() => documentedRelease(pinWith()), /release\.json/);
  });

  it("fails, naming the file, when the pin is not JSON", () => {
    assert.throws(() => documentedRelease(pinWith("{ not json")), /release\.json/);
  });

  it("fails when a field is missing or empty", () => {
    assert.throws(() => documentedRelease(pinWith(pin({ version: undefined }))), /no version/);
    assert.throws(() => documentedRelease(pinWith(pin({ tag: "" }))), /no tag/);
    assert.throws(() => documentedRelease(pinWith("null")), /release\.json: no repository/);
  });

  it("fails when the tag does not name the version", () => {
    assert.throws(() => documentedRelease(pinWith(pin({ tag: "filierai--v0.3.0" }))), /does not name version/);
  });

  it("reads the repository's own pin by default", () => {
    assert.match(pluginVersion(), /^\d+\.\d+\.\d+/);
  });
});
