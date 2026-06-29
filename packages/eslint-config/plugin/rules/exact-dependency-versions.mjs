import {isExact} from "../exact-version.mjs";

const DEP_SECTIONS = new Set(["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"]);

export default {
  meta: {
    type: "problem",
    docs: {
      description: "Require exact dependency versions in package.json (no ^, ~, >=, *, or other ranges).",
    },
    messages: {
      notExact:
        '"{{name}}": "{{spec}}" in {{section}} must be an exact version (e.g. 1.2.3) — ' +
        "no ranges (^, ~, >=, *, ||). Pin the version, or use workspace:/catalog: for internal refs.",
    },
    schema: [],
  },
  create(context) {
    return {
      Document(node) {
        const root = node.body;
        if (!root || root.type !== "Object") {
          return;
        }
        for (const section of root.members) {
          if (!DEP_SECTIONS.has(section.name?.value)) {
            continue;
          }
          if (section.value?.type !== "Object") {
            continue;
          }
          for (const dependency of section.value.members) {
            if (dependency.value?.type !== "String") {
              continue;
            }
            if (isExact(dependency.value.value)) {
              continue;
            }
            context.report({
              loc: dependency.value.loc,
              messageId: "notExact",
              data: {
                name: dependency.name?.value ?? "",
                spec: dependency.value.value,
                section: section.name.value,
              },
            });
          }
        }
      },
    };
  },
};
