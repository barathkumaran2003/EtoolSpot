import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const RESOLVE_EXTENSIONS = [".ts", ".tsx", ".js", ".jsx", ".json"];

function resolveExistingPath(targetPath: string) {
  if (fs.existsSync(targetPath) && fs.statSync(targetPath).isFile()) {
    return targetPath;
  }

  for (const extension of RESOLVE_EXTENSIONS) {
    const filePath = `${targetPath}${extension}`;
    if (fs.existsSync(filePath)) return filePath;
  }

  for (const extension of RESOLVE_EXTENSIONS) {
    const indexPath = path.join(targetPath, `index${extension}`);
    if (fs.existsSync(indexPath)) return indexPath;
  }

  return targetPath;
}

function resolveScopedAlias(source: string, importer?: string) {
  if (!source.startsWith("@/")) return null;

  const scopedImport = importer?.match(
    /[\\/]src[\\/]components[\\/]tools[\\/]([^\\/]+)[\\/]src[\\/]/
  );

  if (scopedImport) {
    return resolveExistingPath(
      path.resolve(
        process.cwd(),
        "src",
        "components",
        "tools",
        scopedImport[1],
        "src",
        source.slice(2)
      )
    );
  }

  return resolveExistingPath(
    path.resolve(process.cwd(), "src", source.slice(2))
  );
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "resolve-scoped-tool-aliases",
      enforce: "pre",
      resolveId(source, importer) {
        return resolveScopedAlias(source, importer);
      },
    },
  ],
});
