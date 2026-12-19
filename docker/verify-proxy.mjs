import assert from "node:assert/strict";

const origin = "http://127.0.0.1:" + (process.env.ALRAHMA_WEB_PORT || "8088");

async function request(path, expected = 200, headers = {}) {
  const response = await fetch(origin + path, {
    headers,
    redirect: "manual",
    signal: AbortSignal.timeout(8000),
  });
  assert.equal(response.status, expected, path + " returned " + response.status);
  return response;
}

const home = await request("/");
const html = await home.text();
assert.match(html, /<html lang="ar" dir="rtl">/);
assert.match(html, /معهد الرحمة/);
assert.match(home.headers.get("cache-control"), /no-cache/);
for (const path of ["/news/1", "/news/1?from=home", "/sheikhs/1", "/schedule"]) {
  assert.equal(await (await request(path)).text(), html, path);
}
console.log("Arabic entry point and direct React routes passed");

for (const [extension, mime] of [["js", /javascript/], ["css", /text\/css/]]) {
  const path = html.match(new RegExp('"(\/assets\/[^"]+\\.' + extension + ')"'))?.[1];
  assert.ok(path, "Missing " + extension + " in the React build");
  const asset = await request(path);
  assert.match(asset.headers.get("content-type"), mime);
  assert.match(asset.headers.get("cache-control"), /immutable/);
  assert.ok((await asset.arrayBuffer()).byteLength > 0);
}
const font = await request("/fonts/Amiri-Bold.woff2");
assert.equal(Buffer.from(await font.arrayBuffer()).toString("ascii", 0, 4), "wOF2");
console.log("Built JavaScript, stylesheet, Arabic font and cache headers passed");

const api = await request("/api/v1?check=proxy");
assert.deepEqual(await api.json(), { service: "alrahma-api", version: "v1" });
const missing = await request("/api/v1/missing", 404, { Accept: "application/json, application/problem+json" });
assert.match(missing.headers.get("content-type"), /json/);
assert.equal((await missing.json()).status, 404);
console.log("Spring API and JSON 404 passed");

for (const path of [
  "/assets/missing.js", "/assets/missing", "/fonts/missing.woff2", "/missing.svg",
  "/actuator", "/actuator/health", "/actuator/health/readiness", "/actuator/env", "/management",
]) {
  const response = await request(path, 404);
  assert.doesNotMatch(await response.text(), /id="root"|"status":"UP"/, path);
}
console.log("Missing assets and private management paths returned 404");
