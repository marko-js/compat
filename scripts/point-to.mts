// Points the packages' `marko.json` at `dist` to publish them, or back at `src`.
import fs from "fs";

const dir = process.argv[2];
if (dir !== "dist" && dir !== "src") throw new Error("Expected dist or src.");

for (const name of ["compat-v4", "marko-widgets"]) {
  const file = new URL(`../packages/${name}/marko.json`, import.meta.url);
  fs.writeFileSync(
    file,
    fs
      .readFileSync(file, "utf8")
      .replace(/(?<=")\.\/(src|dist)\//, `./${dir}/`),
  );
}
