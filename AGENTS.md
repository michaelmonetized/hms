<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

vp dev is not the same thing as vp run dev.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->

## Fast Agent Commands

- Install offline-first: `vp install -- --frozen-lockfile --prefer-offline`
- Prefer cached Vite+ tasks over raw commands during iteration:
  - `vp run check` (cached format + lint + type-check)
  - `vp run test` (cached Vitest run; single file: `vp test run src/lib/<file>.test.ts`)
  - `vp run typecheck` (cached incremental `tsgo -b`)
  - `vp run build` (cached `tsgo -b` + `vp build`)
  - `vp run verify` (runs `check`, `test`, and `build` in parallel with cache sharing)
- Clear the task cache only if needed: `vp cache clean`
