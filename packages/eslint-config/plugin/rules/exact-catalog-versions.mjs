import {isExact} from "../exact-version.mjs";

function keyName(pair) {
  return pair.key && "value" in pair.key ? String(pair.key.value) : "";
}

export default {
  meta: {
    type: "problem",
    docs: {
      description: "Require exact versions in the pnpm-workspace catalog(s) (no ^, ~, ranges).",
    },
    messages: {
      notExact:
        '"{{name}}": "{{spec}}" in {{catalog}} must be an exact version (e.g. 1.2.3) — ' +
        "no ranges (^, ~, >=, *, ||).",
    },
    schema: [],
  },
  create(context) {
    function checkCatalogMapping(mapping, catalogLabel) {
      if (!mapping || mapping.type !== "YAMLMapping") {
        return;
      }
      for (const pair of mapping.pairs) {
        const value = pair.value;
        if (!value || value.type !== "YAMLScalar") {
          continue;
        }
        const spec = String(value.value);
        if (isExact(spec)) {
          continue;
        }
        context.report({
          loc: value.loc,
          messageId: "notExact",
          data: {
            name: keyName(pair),
            spec,
            catalog: catalogLabel,
          },
        });
      }
    }

    return {
      YAMLDocument(node) {
        const root = node.content;
        if (!root || root.type !== "YAMLMapping") {
          return;
        }
        for (const pair of root.pairs) {
          const key = keyName(pair);
          // Only `catalog`/`catalogs`; `overrides:` keys are range selectors, not pins.
          if (key === "catalog") {
            checkCatalogMapping(pair.value, "catalog");
          } else if (key === "catalogs" && pair.value?.type === "YAMLMapping") {
            for (const named of pair.value.pairs) {
              checkCatalogMapping(named.value, `catalogs.${keyName(named)}`);
            }
          }
        }
      },
    };
  },
};
