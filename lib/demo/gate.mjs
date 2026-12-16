const localHosts = new Set(["localhost", "127.0.0.1", "[::1]"]);

/**
 * @param {string | undefined} flag
 * @param {string | undefined} nodeEnvironment
 * @param {string} applicationOrigin
 */
export function isLocalDemoAllowed(flag, nodeEnvironment, applicationOrigin) {
  if (flag !== "true" || nodeEnvironment !== "development") {
    return false;
  }

  const origin = new URL(applicationOrigin);
  return origin.protocol === "http:" && localHosts.has(origin.hostname);
}
