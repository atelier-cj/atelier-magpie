import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { agent } from "../agent.js";

const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));

test("package.json declares an agent-only magpie plugin", () => {
  assert.equal(pkg.magpie.agent, "./agent.js");
  assert.equal(pkg.main, undefined);
  assert.equal(pkg.exports, undefined);
  assert.match(pkg.magpie.icon, /^data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+$/);
  assert.ok(pkg.magpie.icon.length < 1 << 20);
  assert.ok(Buffer.byteLength(pkg.magpie.name) <= 80);
  for (const v of Object.values(pkg.magpie.summary)) {
    assert.ok(Buffer.byteLength(v) <= 300);
  }
});

test("agent descriptor follows magpie's agent rules", () => {
  assert.match(agent.id, /^[a-z0-9][a-z0-9._-]{0,63}$/);
  assert.equal(agent.id === "codex" || agent.id === "claude", false);
  assert.match(agent.bin, /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/);
  assert.equal(agent.model, "model");
  assert.equal(agent.config, "~/.atelier-magpie.toml");
  assert.doesNotThrow(() => new URL(agent.website));
  assert.ok(agent.ua.includes("atelier"));
});

test("launch injects the gateway env and the model flag", () => {
  const { launch } = agent;
  assert.equal(launch.model, "--model");
  assert.equal(launch.env.OPENAI_BASE_URL, "{v1}");
  assert.equal(launch.env.OPENAI_API_KEY, "{key}");
  const value = /^\{(key|url|v1)\}(\/[A-Za-z0-9._~-]+)*\/?$/;
  for (const v of Object.values(launch.env)) {
    assert.match(v, value);
  }
  // malformed values would make magpie refuse to load the plugin
  assert.deepEqual(launch.args, undefined);
  assert.deepEqual(launch.plain, undefined);
});
