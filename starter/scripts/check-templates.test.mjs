// check-templates.test.mjs — cases for check-templates.mjs: run with `node --test scripts/`; each case builds a small repository in a temp folder and runs the checker on it.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const checker = join(here, "check-templates.mjs");
const example = join(here, "..", "example-workspace");

const write = (root, path, value) => {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), JSON.stringify(value, null, 2));
};
const manifest = (kind, name, needs = {}) => ({
  format: "goosy.template/1",
  kind,
  name,
  version: "1.0.0",
  description: null,
  needs: { connections: [], connectors: [], settings: [], ...needs },
});

// A copy of the example bundle, changed by `edit(root)`, checked; returns { code, out }.
function run(edit) {
  const root = mkdtempSync(join(tmpdir(), "check-templates-"));
  try {
    cpSync(example, root, { recursive: true });
    edit(root);
    const result = spawnSync("node", [checker, root], { encoding: "utf8" });
    return { code: result.status, out: result.stdout };
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

const install = (root, list) =>
  write(root, "bundle.json", { format: "goosy.bundle/1", install: list });
const member = (root, folder, kind, name, doc) => {
  write(root, `${folder}/goosy-template.json`, manifest(kind, name));
  write(root, `${folder}/${doc}`, {});
};

test("accepts the example bundle", () => {
  const { code, out } = run(() => {});
  assert.equal(code, 0, out);
  assert.match(out, /all pass\./);
});

test("takes a funnel's purpose and refuses any other", () => {
  const funnel = run((root) => {
    write(root, "bundle.json", { format: "goosy.bundle/1", purpose: "funnel", install: ["connectors/northwind-orders", "automations/thank-five-star-reviews"] }); // prettier-ignore
  });
  assert.equal(funnel.code, 0, funnel.out);
  const other = run((root) => {
    write(root, "bundle.json", { format: "goosy.bundle/1", purpose: "newsletter", install: ["connectors/northwind-orders", "automations/thank-five-star-reviews"] }); // prettier-ignore
  });
  assert.equal(other.code, 1);
  assert.match(other.out, /purpose, when given, must be "funnel"/);
});

test("refuses a member of an unknown kind", () => {
  const { code, out } = run((root) => {
    member(root, "widgets/odd", "gizmo", "Odd", "gizmo.json");
    install(root, ["connectors/northwind-orders", "widgets/odd"]);
  });
  assert.equal(code, 1);
  assert.match(out, /member "widgets\/odd" has kind "gizmo"/);
});

test("accepts a member of a built kind", () => {
  const { code } = run((root) => {
    member(root, "pipelines/sales", "pipeline", "Sales", "pipeline.json");
    install(root, ["pipelines/sales", "connectors/northwind-orders"]);
  });
  assert.equal(code, 0);
});

test("refuses a member listed before a kind that installs first", () => {
  const { code, out } = run((root) =>
    install(root, [
      "automations/thank-five-star-reviews",
      "connectors/northwind-orders",
    ]),
  );
  assert.equal(code, 1);
  assert.match(
    out,
    /lists "automations\/thank-five-star-reviews" \(automation, rank 3\) before "connectors\/northwind-orders" \(connector, rank 2\)/,
  );
});

test("accepts equal ranks in any listed order", () => {
  const { code, out } = run((root) => {
    member(root, "sites/clinic", "site", "Clinic", "site.json");
    write(root, "sites/clinic/site.json", {
      format: "goosy.site/1",
      category: "c",
      tags: [],
      params_schema: {},
      spdx_id: null,
      upstream_repo: null,
      upstream_commit: null,
      license_file_path: null,
      attribution: null,
    });
    mkdirSync(join(root, "sites/clinic/files"), { recursive: true });
    install(root, ["sites/clinic", "connectors/northwind-orders"]);
    const m = manifest("bundle", "Example workspace", {
      settings: ["credential:api_key"],
    });
    write(root, "goosy-template.json", m);
  });
  assert.equal(code, 0, out);
});

test("refuses a bundle inside a bundle and a repeated member", () => {
  const { code, out } = run((root) => {
    member(root, "inner", "bundle", "Inner", "bundle.json");
    install(root, [
      "connectors/northwind-orders",
      "connectors/northwind-orders",
      "inner",
    ]);
  });
  assert.equal(code, 1);
  assert.match(out, /names a package twice/);
  assert.match(out, /never another bundle/);
});

test("refuses needs that is not the union of the members'", () => {
  const { code, out } = run((root) =>
    write(root, "goosy-template.json", manifest("bundle", "Example workspace")),
  );
  assert.equal(code, 1);
  assert.match(out, /needs\.settings should be \["credential:api_key"\]/);
});

test("a knowledge pack is one source: a list of sources is refused", () => {
  const source = (extra) => ({
    display_name: "Menu",
    summary: "The menu",
    kind: "document",
    ingestion_cadence: "once",
    ...extra,
  });
  const pack = (root, doc) => {
    write(root, "kp/goosy-template.json", manifest("knowledge_pack", "Menu"));
    write(root, "kp/knowledge-pack.json", {
      format: "goosy.knowledge_pack/1",
      name: "Menu",
      summary: "The menu",
      ...doc,
    });
  };
  const list = run((root) =>
    pack(root, { sources: [source({ url: "https://example.com/menu" })] }),
  );
  assert.equal(list.code, 1);
  assert.match(list.out, /"sources", which the format does not allow/);
  const both = run((root) =>
    pack(root, {
      source: source({ url: "https://example.com/menu", file: "menu.pdf" }),
    }),
  );
  assert.equal(both.code, 1);
  assert.match(both.out, /exactly one of url/);
  const one = run((root) =>
    pack(root, { source: source({ url: "https://example.com/menu" }) }),
  );
  assert.equal(one.code, 0, one.out);
});

test("holds a site and an app to the shape Import reads", () => {
  const { code, out } = run((root) => {
    member(root, "sites/clinic", "site", "Clinic", "site.json");
    write(root, "sites/clinic/site.json", { name: "Clinic", description: "d", category: "c", tags: [], params_schema: {} }); // prettier-ignore
    mkdirSync(join(root, "sites/clinic/files"), { recursive: true });
    member(root, "apps/portal", "app", "Portal", "app.json");
    write(root, "apps/portal/app.json", { format: "goosy.app/1", starter: "app_next" }); // prettier-ignore
    mkdirSync(join(root, "apps/portal/files"), { recursive: true });
  });
  assert.equal(code, 1);
  assert.match(out, /sites\/clinic: site\.json has "name", which the format does not allow/);
  assert.match(out, /sites\/clinic: site\.json "format" must be "goosy\.site\/1"/);
  assert.doesNotMatch(out, /apps\/portal/);
});
