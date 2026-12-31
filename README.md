<h1 align="center">@caffelatte23/config</h1>

<p align="center">
  <strong>Shared linting and formatting presets for JavaScript and TypeScript projects.</strong><br>
  A pnpm monorepo built with Vite+, publishing configs for Oxc (Oxlint / Oxfmt) and ESLint.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License: MIT">
  <img src="https://img.shields.io/badge/toolchain-Vite%2B-646CFF.svg" alt="Toolchain: Vite+">
  <img src="https://img.shields.io/badge/TypeScript-ESM-3178C6.svg" alt="TypeScript ESM">
</p>

---

## Packages

| Package | Description | Path |
| --- | --- | --- |
| `@caffelatte23/oxc-config` | Shared Oxlint and Oxfmt presets (`./lint`, `./fmt`) | [packages/oxc](packages/oxc) |
| `@caffelatte23/eslint-config` | Shared ESLint flat config with `typescript-eslint` and `.gitignore` support | [packages/eslint](packages/eslint) |

## Usage

### `@caffelatte23/oxc-config`

```sh
pnpm add -D @caffelatte23/oxc-config oxlint oxfmt
```

Configure `oxlint.config.ts`:

```ts
import { defineConfig } from "oxlint";
import lint from "@caffelatte23/oxc-config/lint";

export default defineConfig({
  extends: [lint],
  rules: {},
});
```

Configure `oxfmt.config.ts` (`oxfmt` does not support `extends`, so spread the preset):

```ts
import { defineConfig } from "oxfmt";
import fmt from "@caffelatte23/oxc-config/fmt";

export default defineConfig({
  ...fmt,
});
```

### `@caffelatte23/eslint-config`

```sh
pnpm add -D @caffelatte23/eslint-config eslint typescript
```

Configure `eslint.config.mjs`:

```js
import config from "@caffelatte23/eslint-config";

export default config();
```

## Development

This monorepo uses [Vite+](https://viteplus.dev/) (`vp`) as its unified toolchain.

```sh
vp install       # Install workspace dependencies
vp check         # Format, lint, and type-check
vp run -r test   # Run tests across all packages
vp run -r build  # Build all packages
```

## License

Packages in this repository are licensed under the **MIT License** (see each package's `package.json`).
