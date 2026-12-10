#!/usr/bin/env node
// Checks the pin of the documented release against the plugin's repository: the tag exists there, and the plugin
// manifest at that tag carries the pinned version. It needs the network; the build does not run it.
import { pathToFileURL } from "node:url";
import { documentedRelease } from "../src/lib/version.mjs";

/** The URL of the plugin manifest at the pinned tag. */
export const manifestUrl = ({ repository, tag }) =>
  `https://raw.githubusercontent.com/${repository}/${tag}/.claude-plugin/plugin.json`;

/** The problem with the manifest found at the pinned tag, or null when it matches the pin. */
export function mismatch(pin, manifestText) {
  let manifest;
  try {
    manifest = JSON.parse(manifestText);
  } catch (error) {
    return `the manifest at ${pin.tag} is not JSON: ${error.message}`;
  }
  if (manifest?.version !== pin.version) {
    return `the manifest at ${pin.tag} has version ${manifest?.version}, the pin has ${pin.version}`;
  }
  return null;
}

async function main() {
  const pin = documentedRelease();
  const url = manifestUrl(pin);
  const response = await fetch(url);
  if (response.status === 404) throw new Error(`${pin.repository} has no tag ${pin.tag}, or no manifest at it (${url})`);
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const problem = mismatch(pin, await response.text());
  if (problem) throw new Error(problem);
  console.log(`The pin matches ${pin.repository} at ${pin.tag}: version ${pin.version}.`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(`check-release: ${error.message}`);
    process.exitCode = 1;
  });
}
