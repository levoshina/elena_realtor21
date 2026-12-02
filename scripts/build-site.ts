import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const outDir = "dist";
const serverDir = await mkdtemp(join(tmpdir(), "realtor-prerender-"));
try {
  await build({ build: { outDir } });
  await build({
    build: {
      ssr: "src/entry-server.tsx",
      ssrEmitAssets: true,
      outDir: serverDir,
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: {
        output: { entryFileNames: "entry-server.mjs" },
      },
    },
    ssr: { noExternal: true },
  });

  // Image imports are referenced by the pre-rendered HTML.
  await cp(join(serverDir, "assets"), join(outDir, "assets"), {
    recursive: true,
  });
  const { renderPage } = await import(
    pathToFileURL(join(serverDir, "entry-server.mjs")).href
  );
  const indexPath = join(outDir, "index.html");
  const template = await readFile(indexPath, "utf8");
  const root = '<div id="root"></div>';
  if (!template.includes(root)) {
    throw new Error("Не найден корневой элемент для статической отрисовки");
  }
  await writeFile(
    indexPath,
    template.replace(root, () => `<div id="root">${renderPage()}</div>`),
  );
} finally {
  await rm(serverDir, { recursive: true, force: true });
}
