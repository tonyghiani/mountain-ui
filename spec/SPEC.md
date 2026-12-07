# SPEC — Modernize mountain-ui tooling

## Goal

Replace aging tooling in the mountain-ui monorepo with faster, modern alternatives while keeping the same behavior (builds, tests, lint, format, releases).

## Requirements

| ID  | Requirement                                                                                                                                                                                          |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R1  | Replace Yarn v1 with pnpm v12; add `pnpm-workspace.yaml` with catalogs; replace `yarn.lock` with `pnpm-lock.yaml`                                                                                    |
| R2  | Replace Jest + ts-jest with Vitest v5.1.2; migrate all test files; update test scripts                                                                                                               |
| R3  | Replace ESLint + Prettier with oxlint + oxfmt (full replacement); delete `eslint.config.mjs` and `.prettierrc.json`; add `.oxlintrc.json` and `oxfmtrc.jsonc`; update lint-staged and Husky commands |
| R4  | Replace Lerna + lerna-changelog with changesets for versioning/changelog/release                                                                                                                     |
| R5  | Update GitHub Actions: cache@v4, setup-node@v4, Node 22, pnpm install                                                                                                                                |
| R6  | Upgrade dependencies: react/react-dom ^19, @types/react ^19, tailwindcss ^4, typescript ^5.8, vite latest                                                                                            |

## Edge cases

- oxlint does not cover eslint-plugin-import, simple-import-sort, react-hooks/exhaustive-deps, or type-aware @typescript-eslint rules; those are dropped. Type safety is covered by `tsc --noEmit`.
- Tailwind v4 changes the config model; if it breaks existing PostCSS configs, pin Tailwind v3 and upgrade in a follow-up.
- The untracked `packages/react-components/src/components/molecules/Drawer/` directory is legacy and must remain untracked, out of this change.

## Out of scope

- Rewriting component source code (only tooling/config changes)
- Storybook migration (stays on v8 unless it breaks)
- Publishing to npm (CI release workflow changes but no actual publish)

## Tasks with acceptance criteria

| Task                   | Acceptance criteria                                                                             | Status |
| ---------------------- | ----------------------------------------------------------------------------------------------- | ------ |
| T1 pnpm migration      | `pnpm install --frozen-lockfile` succeeds; `pnpm-lock.yaml` exists; `yarn.lock` removed         | Done   |
| T2 Vitest migration    | `vitest run` passes; `jest.config.js` and `jest.config.base.js` removed                         | Done   |
| T3 oxlint/oxfmt swap   | `oxlint .` exits 0; `oxfmt --check` passes; `eslint.config.mjs` and `.prettierrc.json` removed  | Done   |
| T4 changesets          | `changeset version` and `changeset publish` scripts work; `lerna` and `lerna-changelog` removed | Done   |
| T5 CI update           | Workflow uses cache@v4, setup-node@v4, Node 22, pnpm install                                    | Done   |
| T6 Dependency upgrades | `tsc --noEmit` passes with react ^19, tailwind ^4, typescript ^5.8                              | Done   |

## Decisions already made

- pnpm over Yarn v1 (install speed, workspace catalogs, strict node_modules)
- Vitest over Jest (Vite-native, no dual pipeline, Jest-compatible API)
- oxlint + oxfmt full replacement over keeping ESLint (single fast Rust toolchain)
- changesets over Lerna (modern release standard for multi-package repos)
- Turborepo NOT adopted; Nx kept for task caching (avoids unnecessary churn)

## Questions remaining

None — all decisions settled in prior discussion.
