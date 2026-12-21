const test = require("node:test");
const assert = require("node:assert/strict");
const Module = require("node:module");
const path = require("node:path");

test("gui-experimental plugin registers wordmark style", () => {
  const pluginPath = path.resolve(__dirname, "..", "gui-experimental.cjs");
  const Style = Symbol("Style");
  let definedSpec = null;

  const originalLoad = Module._load;
  Module._load = function patchedLoad(request, parent, isMain) {
    if (request === "@opencode/plugin/gui") {
      return {
        Style,
        Plugin: {
          define(spec) {
            definedSpec = spec;
            return spec;
          },
        },
      };
    }
    return originalLoad.apply(this, arguments);
  };

  delete require.cache[pluginPath];

  let exported;
  try {
    exported = require(pluginPath);
  } finally {
    Module._load = originalLoad;
  }

  assert.ok(definedSpec, "Plugin.define should be called");
  assert.equal(exported.default, definedSpec, "default export should be the defined plugin");
  assert.equal(typeof exported.default.setup, "function", "plugin should define setup(ctx)");

  const calls = [];
  exported.default.setup({
    add(kind, css) {
      calls.push({ kind, css });
    },
  });

  assert.equal(calls.length, 1, "setup should register exactly one style block");
  assert.equal(calls[0].kind, Style, "setup should register a Style");
  assert.match(
    calls[0].css,
    /\[data-component="new-session-wordmark"\] \[data-slot="wordmark-flat"\]/,
    "CSS should target the new-session wordmark slot"
  );
  assert.match(calls[0].css, /content:\s*"zalupAI";/, "CSS should define the custom wordmark content");
});
