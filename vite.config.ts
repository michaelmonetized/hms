import { defineConfig, lazyPlugins } from "vite-plus";

export default defineConfig({
  fmt: {
    ignorePatterns: ["convex/_generated/**", "dist/**"],
  },
  lint: {
    ignorePatterns: ["convex/**", "dist/**"],
    plugins: ["react", "typescript", "oxc"],
    rules: {
      "react/rules-of-hooks": "error",
      "react/only-export-components": [
        "warn",
        {
          allowConstantExport: true,
          allowExportNames: [
            "useHMS",
            "useEditDoc",
            "useCollectionData",
            "useDebouncedBlocks",
            "useDynamicContext",
            "useSetDynamicDocument",
            "useEditorRender",
            "useDocumentBody",
            "useCart",
          ],
        },
      ],
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "vitest",
              message: "Use 'vite-plus/test' instead of 'vitest' in Vite+ projects.",
            },
          ],
          patterns: [
            {
              group: ["vitest/*", "@vitest/*"],
              message: "Use 'vite-plus/test/*' instead of vitest packages in Vite+ projects.",
            },
          ],
        },
      ],
    },
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  run: {
    cache: {
      scripts: true,
      tasks: true,
    },
    tasks: {
      check: "vp check",
      typecheck: {
        command: "tsgo -b",
        input: [{ auto: true }, "!**/*.tsbuildinfo"],
        output: [{ auto: true }, "!**/*.tsbuildinfo"],
      },
      verify: {
        command: "true",
        dependsOn: ["check", "test", "build"],
        cache: false,
      },
    },
  },
  test: {
    include: ["src/**/*.test.ts"],
    isolate: false,
    pool: "threads",
  },
  plugins: [
    lazyPlugins(async () => {
      if (process.env.VITEST) return [];
      const [{ default: react }, { default: tailwindcss }] = await Promise.all([
        import("@vitejs/plugin-react"),
        import("@tailwindcss/vite"),
      ]);
      return [react(), tailwindcss()];
    }),
  ],
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-dom/client",
      "react-router-dom",
      "lucide-react",
      "convex/react",
      "@clerk/react",
      "zod",
    ],
  },
  resolve: {
    tsconfigPaths: true,
  },
});
