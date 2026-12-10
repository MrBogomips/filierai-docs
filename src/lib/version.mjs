// The plugin release the site documents, read at build time from the pin in src/data/release.json, so that no
// page states the version by hand. A missing pin or version fails the build and names the file.
import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * The pin's path. It comes from the working directory because Astro bundles this module, so its own location
 * is not stable at build time; the site is built and tested from the repository's root.
 */
const pinPath = () => join(process.cwd(), "src", "data", "release.json");

/** The documented release: `{ repository, version, tag }`, as the pin at the given path states it. */
export function documentedRelease(path = pinPath()) {
  let pin;
  try {
    pin = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw new Error(`${path}: ${error.message}`);
  }
  for (const field of ["repository", "version", "tag"]) {
    if (typeof pin?.[field] !== "string" || pin[field] === "") throw new Error(`${path}: no ${field}`);
  }
  if (!pin.tag.endsWith(`v${pin.version}`)) throw new Error(`${path}: tag ${pin.tag} does not name version ${pin.version}`);
  return { repository: pin.repository, version: pin.version, tag: pin.tag };
}

/** The version of the documented release. */
export const pluginVersion = (path) => documentedRelease(path).version;
