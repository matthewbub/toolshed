export const ALLOWED_PROTOCOLS = ["workspace:", "catalog:", "link:", "file:"];

// Exact semver: 1.2.3, optionally with -prerelease and/or +build metadata.
export const EXACT_SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z-.]+)?(?:\+[0-9A-Za-z-.]+)?$/;

export function isExact(spec) {
  if (typeof spec !== "string") {
    return false;
  }
  const trimmed = spec.trim();
  if (ALLOWED_PROTOCOLS.some((protocol) => trimmed.startsWith(protocol))) {
    return true;
  }
  return EXACT_SEMVER.test(trimmed);
}
