# @matthewbub/toolshed/prettier-config

Shared [Prettier](https://prettier.io) configuration. Shipped as part of [`@matthewbub/toolshed`](../../README.md).

## Install

```sh
npm install --save-dev @matthewbub/toolshed prettier
```

## Usage

Reference it from the `prettier` field of your `package.json`:

```json
{
  "prettier": "@matthewbub/toolshed/prettier-config"
}
```

To extend it, create a `prettier.config.mjs` instead:

```js
import base from "@matthewbub/toolshed/prettier-config";

/** @type {import("prettier").Config} */
export default {
  ...base,
  // your overrides
};
```

## What it sets

| Option           | Value          |
| ---------------- | -------------- |
| `quoteProps`     | `"consistent"` |
| `bracketSpacing` | `false`        |
| `objectWrap`     | `"preserve"`   |
| `printWidth`     | `120`          |
