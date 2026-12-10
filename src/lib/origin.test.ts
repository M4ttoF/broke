// Run: node src/lib/origin.test.ts
import assert from "node:assert/strict";
import { isLoopbackHost, siteOrigin } from "./origin.ts";

// What `next start` hands a route behind `tailscale serve`: request.url says localhost, the Host header has the real name.
const req = (url: string, host?: string) => new Request(url, { headers: host ? { host } : {} });
const tailnet = req("https://localhost:3000/", "my-pc.tail1234.ts.net");
assert.equal(siteOrigin(tailnet), "https://my-pc.tail1234.ts.net");
assert.equal(isLoopbackHost(tailnet), false, "a tailnet visit is not this computer");

assert.equal(siteOrigin(req("http://localhost:3000/", "localhost:3000")), "http://localhost:3000");
assert.equal(isLoopbackHost(req("http://localhost:3000/", "localhost:3000")), true);
assert.equal(isLoopbackHost(req("http://localhost:3000/", "127.0.0.1:3001")), true);
assert.equal(isLoopbackHost(req("http://localhost:3000/", "[::1]:3000")), true);
assert.equal(siteOrigin(req("http://localhost:3000/", "[::1]:3000")), "http://[::1]:3000");

// No Host, or one that isn't a host name: fall back to request.url.
assert.equal(siteOrigin(req("http://localhost:3000/")), "http://localhost:3000");
assert.equal(siteOrigin(req("http://localhost:3000/", "evil.com/path")), "http://localhost:3000");
assert.equal(siteOrigin(req("http://localhost:3000/", "a@evil.com")), "http://localhost:3000");
assert.equal(isLoopbackHost(req("http://localhost:3000/")), false, "no Host header: not trusted as local");
console.log("origin ok");
