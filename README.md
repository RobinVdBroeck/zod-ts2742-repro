# Zod v4 TS2742 Minimal Repro

Minimal reproduction for TypeScript error TS2742 when using Zod v4 with `moduleResolution: "node16"` and `declaration: true`.

## The Problem

When a file exports a value whose inferred type contains `JSONType` (e.g. via `z.json()`), but does **not** directly import from `"zod"`, TypeScript cannot name the type in the emitted `.d.ts` because the subpath `zod/v4/core/util` is missing from Zod's `exports` map.

```
src/index.ts(3,17): error TS2742: The inferred type of 'getData' cannot be named
without a reference to '../node_modules/zod/v4/core/util.cjs'.
This is likely not portable. A type annotation is necessary.
```

## Reproduce

```sh
pnpm install
pnpm build
```

## Fix

Add `"./v4/core/util"` to the `exports` field in Zod's `package.json`:

```json
"./v4/core/util": {
    "types": "./v4/core/util.d.cts",
    "import": "./v4/core/util.js",
    "require": "./v4/core/util.cjs"
}
```
