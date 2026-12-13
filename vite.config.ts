import { existsSync, readFileSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import Icons from "unplugin-icons/vite";
import { defineConfig, lazyPlugins } from "vite-plus";

const DOCS = ["README.md", "AGENTS.md"];
const GATES = "vp check && vp test && vp build";
const CI = ".github/workflows/ci.yml";

function localTargets(markdown: string): string[] {
  const text = markdown.replace(/^```[\s\S]*?^```/gm, "");
  return [...text.matchAll(/\]\(([^)\s]+)\)|src="([^"\s]+)"/g)]
    .map((match) => (match[1] ?? match[2] ?? "").replace(/[?#].*$/, ""))
    .filter(
      (target) => target !== "" && !target.startsWith("//") && !/^[a-z][a-z0-9+.-]*:/i.test(target),
    );
}

function checkDocs(): void {
  const broken = DOCS.flatMap((doc) =>
    localTargets(readFileSync(doc, "utf8"))
      .filter((target) => !existsSync(target))
      .map((target) => `${doc}: ${target}`),
  );
  if (broken.length > 0) {
    throw new Error(`Broken local links:\n${broken.join("\n")}`);
  }
  if (
    !readFileSync("AGENTS.md", "utf8").includes(GATES) ||
    !readFileSync(CI, "utf8").includes(GATES)
  ) {
    throw new Error(`AGENTS.md and ${CI} must both run "${GATES}".`);
  }
}

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    ignorePatterns: ["src/routeTree.gen.ts"],
  },
  lint: {
    ignorePatterns: ["src/routeTree.gen.ts"],
    plugins: ["react", "typescript", "oxc"],
    rules: {
      "react/rules-of-hooks": "error",
      "react/only-export-components": [
        "warn",
        {
          allowConstantExport: true,
        },
      ],
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    overrides: [
      {
        files: ["src/routes/**"],
        rules: {
          "react/only-export-components": "off",
        },
      },
    ],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
    ],
  },
  test: {
    include: ["src/**/*.test.ts"],
  },
  plugins: lazyPlugins(() => [
    {
      name: "docs-check",
      apply: "build",
      buildStart: checkDocs,
    },
    tanstackRouter({ target: "react", autoCodeSplitting: true }),
    Icons({ compiler: "jsx", jsx: "react" }),
    react(),
    tailwindcss(),
  ]),
});
