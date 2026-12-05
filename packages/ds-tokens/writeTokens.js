// Copies the built style CSS to public/themes/css/ (served by Storybook and read by the
// check scripts), flat: terminal.css, groovy.css, tech.css, andalusian.css, km.css.
import { cp, mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const cssFolder = path.join(here, "build/css");
const exportFolder = path.resolve(here, "../../public/themes/css");

// start clean: stale files (the 1.x theme1–4.css) must not linger for the checks
await rm(exportFolder, { recursive: true, force: true });
await mkdir(exportFolder, { recursive: true });
for (const folder of await readdir(cssFolder)) {
  const folderPath = path.join(cssFolder, folder);
  if (!(await stat(folderPath)).isDirectory()) continue;
  for (const file of await readdir(folderPath)) {
    if (!file.endsWith(".css")) continue;
    await cp(path.join(folderPath, file), path.join(exportFolder, file));
    console.log(`✅ public/themes/css/${file}`);
  }
}
