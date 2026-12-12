#!/usr/bin/env node
// check-templates.mjs — checks every template package and bundle in this repository against goosy.template/1 before you push; the spec is the template-spec file in the docs folder.
// Run it with node from the repository root; an optional argument names the folder to check. Exit 0 when every package passes, 1 otherwise. No dependencies. Import in Goosy Bear is the authority; this catches what it would refuse.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

// Spec § 3: each kind's document, whether Import can read it today, and its install rank in a bundle (lowest installs first; null: never a member).
// Copied from the kind registry (`TEMPLATE_PACKAGE_KINDS`); update `built` when the spec's table is refreshed.
const KINDS = {
  automation: { file: "automation.json", built: true, rank: 3 },
  connector: { file: "connector.json", built: true, rank: 2 },
  site: { file: "site.json", built: true, rank: 2 },
  app: { file: "app.json", built: true, rank: 2 },
  dashboard: { file: "dashboard.json", built: true, rank: 3 },
  email: { file: "email.json", built: true, rank: 2 },
  email_sequence: { file: "email-sequence.json", built: true, rank: 3 },
  cold_outreach_sequence: {
    file: "cold-outreach-sequence.json",
    built: true,
    rank: 3,
  },
  form: { file: "form.json", built: true, rank: 1 },
  pipeline: { file: "pipeline.json", built: true, rank: 1 },
  video_look: { file: "video-look.json", built: true, rank: 2 },
  image_style: { file: "image-style.json", built: true, rank: 2 },
  knowledge_pack: { file: "knowledge-pack.json", built: true, rank: 2 },
  video_style: { file: "video-style.json", built: true, rank: 2 },
  artifact_template: { file: "artifact-template.json", built: true, rank: 2 },
  posting_cadence: { file: "posting-cadence.json", built: true, rank: 2 },
  ad_campaign: { file: "ad-campaign.json", built: true, rank: 2 },
  custom_fields: { file: "custom-fields.json", built: true, rank: 0 },
  smart_list: { file: "smart-list.json", built: true, rank: 1 },
  bundle: { file: "bundle.json", built: true, rank: null },
};

const MANIFEST = "goosy-template.json";
const VERSION = /^(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/;
const SEGMENT = /^[A-Za-z0-9._-]+$/;
const UUID =
  /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i;
const SECRET_KEY =
  /^(tenant_id|workspace_id|api_key|apikey|token|access_token|refresh_token|secret|client_secret|password|authorization)$/i;
const SECRET_VALUE = /^(sk_|pk_live|ghp_|gho_|github_pat_|xox[bap]-|Bearer\s)/;
const SKIP = new Set([".git", "node_modules", ".claude", "docs", "scripts"]);

const root = process.argv[2] ?? ".";
const problems = [];
const notes = [];
let packages = 0;

const fail = (folder, message) =>
  problems.push(`${folder === "" ? "." : folder}: ${message}`);

function readJson(folder, file) {
  const path = join(root, folder, file);
  if (!existsSync(path)) {
    fail(folder, `${file} is missing.`);
    return null;
  }
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    fail(folder, `${file} is not JSON.`);
    return null;
  }
}

function manifestFolders(dir = "") {
  const found = [];
  for (const entry of readdirSync(join(root, dir))) {
    if (SKIP.has(entry) && dir === "") continue;
    if (entry === "node_modules" || entry === ".git") continue;
    const path = dir === "" ? entry : `${dir}/${entry}`;
    if (statSync(join(root, path)).isDirectory())
      found.push(...manifestFolders(path));
    else if (entry === MANIFEST) found.push(dir);
  }
  return found;
}

const isRecord = (v) =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const text = (v, max) =>
  typeof v === "string" && v.trim().length > 0 && v.length <= max;
const strings = (v, max = 200, len = 200) =>
  Array.isArray(v) &&
  v.length <= max &&
  v.every((s) => typeof s === "string" && s.length > 0 && s.length <= len);
const AUTH_MODES = [
  "none",
  "api_key",
  "bearer",
  "oauth2_authorization_code",
  "oauth2_client_credentials",
  "mcp_oauth",
];

function strict(folder, where, value, allowed, required = allowed) {
  if (!isRecord(value)) return fail(folder, `${where} must be an object.`);
  for (const key of Object.keys(value))
    if (!allowed.includes(key))
      fail(folder, `${where} has "${key}", which the format does not allow.`);
  for (const key of required)
    if (!(key in value)) fail(folder, `${where} is missing "${key}".`);
}

// Spec § 2: no id, scope, credential or secret travels.
function scanForbidden(folder, file, node, path = "") {
  if (Array.isArray(node))
    return node.forEach((item, i) =>
      scanForbidden(folder, file, item, `${path}[${i}]`),
    );
  if (isRecord(node)) {
    for (const [key, value] of Object.entries(node)) {
      if (SECRET_KEY.test(key))
        fail(
          folder,
          `${file} ${path}.${key} is a field that never travels (spec § 2).`,
        );
      scanForbidden(folder, file, value, `${path}.${key}`);
    }
    return;
  }
  if (typeof node === "string") {
    if (UUID.test(node))
      fail(
        folder,
        `${file} ${path} holds an id; name the row instead (spec § 2).`,
      );
    if (SECRET_VALUE.test(node))
      fail(folder, `${file} ${path} looks like a credential (spec § 2).`);
  }
}

function checkConnector(folder, doc, manifest) {
  strict(folder, "connector.json", doc, [
    "format",
    "kind",
    "display_name",
    "endpoint_url",
    "spec_url",
    "spec_operation_ids",
    "auth_mode",
    "auth_header_name",
    "docs_url",
    "docs_llms_url",
  ]);
  if (doc.format !== "goosy.connector/1")
    fail(folder, 'connector.json format must be "goosy.connector/1".');
  if (!["mcp", "openapi"].includes(doc.kind))
    fail(folder, 'connector.json kind must be "mcp" or "openapi".');
  if (!text(doc.display_name, 120))
    fail(folder, "connector.json display_name must be 1 to 120 characters.");
  for (const key of ["endpoint_url", "spec_url", "docs_url", "docs_llms_url"]) {
    const value = doc[key];
    if (value === null && key !== "endpoint_url") continue;
    try {
      new URL(value);
    } catch {
      fail(
        folder,
        `connector.json ${key} must be a full URL${key === "endpoint_url" ? "" : " or null"}.`,
      );
    }
  }
  if (
    doc.spec_operation_ids !== null &&
    !strings(doc.spec_operation_ids, 500, 600)
  )
    fail(
      folder,
      "connector.json spec_operation_ids must be a list of names or null.",
    );
  if (!AUTH_MODES.includes(doc.auth_mode))
    fail(
      folder,
      `connector.json auth_mode must be one of ${AUTH_MODES.join(", ")}.`,
    );
  if (doc.auth_header_name !== null && !text(doc.auth_header_name, 200))
    fail(
      folder,
      "connector.json auth_header_name must be a header name or null.",
    );
  const want = doc.auth_mode === "none" ? [] : [`credential:${doc.auth_mode}`];
  if (JSON.stringify(manifest.needs.settings) !== JSON.stringify(want))
    fail(
      folder,
      `needs.settings should be ${JSON.stringify(want)} for auth_mode "${doc.auth_mode}".`,
    );
}

function checkAutomation(folder, doc, manifest) {
  strict(
    folder,
    "automation.json",
    doc,
    ["format", "source", "definition", "version", "callable", "requires"],
    ["format", "definition", "version", "requires"],
  );
  if (doc.format !== "revastack.automation-definition/1")
    fail(
      folder,
      'automation.json format must be "revastack.automation-definition/1".',
    );
  if (doc.source !== undefined)
    fail(
      folder,
      "automation.json carries a source pointer; leave it out of a package (spec § 3).",
    );
  if (
    !isRecord(doc.definition) ||
    !isRecord(doc.version) ||
    !isRecord(doc.requires)
  )
    return;
  strict(folder, "automation.json definition", doc.definition, [
    "key",
    "display_name",
    "description",
  ]);
  strict(
    folder,
    "automation.json version",
    doc.version,
    [
      "steps",
      "edges",
      "trigger_config",
      "metadata",
      "template_parameters",
      "review_gated",
    ],
    ["steps", "edges", "trigger_config", "metadata", "review_gated"],
  );
  strict(
    folder,
    "automation.json requires",
    doc.requires,
    [
      "connections",
      "connector_tools",
      "call_hosts",
      "callees",
      "jobs",
      "boards",
      "tables",
      "stages",
      "documents",
    ],
    [
      "connections",
      "connector_tools",
      "call_hosts",
      "callees",
      "jobs",
      "boards",
      "tables",
      "stages",
    ],
  );
  if (!Array.isArray(doc.version.steps) || doc.version.steps.length === 0)
    fail(folder, "automation.json needs at least one step.");
  const v = doc.version;
  if (typeof v.review_gated !== "boolean")
    fail(folder, "automation.json review_gated must be true or false.");
  if (v.edges !== null && !(Array.isArray(v.edges) && v.edges.every(isRecord)))
    fail(folder, "automation.json edges must be a list of objects or null.");
  if (v.trigger_config !== null && !isRecord(v.trigger_config))
    fail(folder, "automation.json trigger_config must be an object or null.");
  if (!isRecord(v.metadata))
    fail(folder, "automation.json metadata must be an object.");
  if (!Array.isArray(v.steps) || !v.steps.every(isRecord))
    fail(folder, "automation.json steps must be a list of objects.");
  const def = doc.definition;
  if (!text(def.key, 120) || !text(def.display_name, 120))
    fail(
      folder,
      "automation.json definition needs a key and a display_name of up to 120 characters.",
    );
  if (
    def.description !== null &&
    !(typeof def.description === "string" && def.description.length <= 600)
  )
    fail(
      folder,
      "automation.json definition.description must be text up to 600 characters, or null.",
    );
  const r = doc.requires;
  for (const [key, value] of Object.entries(r))
    if (!Array.isArray(value) || !value.every((n) => typeof n === "string"))
      fail(folder, `automation.json requires.${key} must be a list of names.`);
  const list = (v) => (Array.isArray(v) ? v : []);
  const settings = [
    ...list(r.callees).map((n) => `automation:${n}`),
    ...list(r.boards).map((n) => `board:${n}`),
    ...list(r.tables).map((n) => `table:${n}`),
    ...list(r.stages).map((n) => `stage:${n}`),
    ...list(r.documents).map((n) => `document:${n}`),
    ...list(r.jobs).map((n) => `job:${n}`),
  ];
  const connections = [
    ...list(r.connections),
    ...list(r.call_hosts).map((h) => `host:${h}`),
  ];
  const same = (a, b) =>
    JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
  if (!same(manifest.needs.connections, connections))
    fail(
      folder,
      `needs.connections should be ${JSON.stringify(connections)}, built from the document's requires.`,
    );
  if (!same(manifest.needs.connectors, list(r.connector_tools)))
    fail(
      folder,
      `needs.connectors should be ${JSON.stringify(list(r.connector_tools))}, built from the document's requires.`,
    );
  if (!same(manifest.needs.settings, settings))
    fail(
      folder,
      `needs.settings should be ${JSON.stringify(settings)}, built from the document's requires.`,
    );
}

function checkManifest(folder, manifest) {
  strict(
    folder,
    MANIFEST,
    manifest,
    ["format", "kind", "name", "version", "description", "needs"],
    ["format", "kind", "name", "version", "needs"],
  );
  if (manifest.format !== "goosy.template/1")
    fail(folder, `${MANIFEST} format must be "goosy.template/1".`);
  if (!text(manifest.name, 120))
    fail(folder, `${MANIFEST} name must be 1 to 120 characters.`);
  if (typeof manifest.version !== "string" || !VERSION.test(manifest.version))
    fail(folder, `${MANIFEST} version must look like 1.2.0.`);
  if (
    manifest.description != null &&
    (typeof manifest.description !== "string" ||
      manifest.description.length > 600)
  )
    fail(
      folder,
      `${MANIFEST} description must be text up to 600 characters, or null.`,
    );
  strict(folder, `${MANIFEST} needs`, manifest.needs, [
    "connections",
    "connectors",
    "settings",
  ]);
  if (isRecord(manifest.needs))
    for (const key of ["connections", "connectors", "settings"])
      if (!strings(manifest.needs[key]))
        fail(folder, `${MANIFEST} needs.${key} must be a list of names.`);
  if (
    folder !== "" &&
    !folder.split("/").every((s) => SEGMENT.test(s) && s !== "." && s !== "..")
  )
    fail(
      folder,
      "a package folder uses letters, digits, dot, dash and underscore only.",
    );
}

// Spec section 2 for the files a package ships: any text file below the package folder, a nested package's included.
const TEXT_SECRET =
  /(-----BEGIN [A-Z ]*PRIVATE KEY-----|\b(sk_live|sk_test|pk_live|ghp|gho|github_pat|AKIA)[_A-Za-z0-9]{8,}|xox[bap]-[0-9A-Za-z-]{10,}|\b(api[_-]?key|secret|token|password|client_secret)\b["']?\s*[:=]\s*["'][^"'\s]{8,}["'])/i;
function scanSource(folder) {
  const walk = (dir) => {
    for (const entry of readdirSync(join(root, dir))) {
      if (entry === "node_modules" || entry === ".git") continue;
      const path = dir === "" ? entry : `${dir}/${entry}`;
      const full = join(root, path);
      if (statSync(full).isDirectory()) {
        walk(path);
        continue;
      }
      if (
        /^\.env(\..*)?$/.test(entry) &&
        !/\.(example|sample|template)$/.test(entry)
      ) {
        fail(
          path,
          "an environment file never travels; keep only a .env.example listing names.",
        );
        continue;
      }
      if (statSync(full).size > 2_000_000) continue;
      const body = readFileSync(full);
      if (body.includes(0)) continue;
      const hit = TEXT_SECRET.exec(body.toString("utf8"));
      if (hit)
        fail(path, "looks like a credential; remove it (spec section 2).");
    }
  };
  walk(folder);
}

// Spec § 3: a knowledge pack is one source, one document (`file`, a path under files/) or one link (`url`). Several documents travel as a bundle of packs.
function checkKnowledgePack(folder, doc) {
  strict(folder, "knowledge-pack.json", doc, [
    "format",
    "name",
    "summary",
    "source",
  ]);
  if (doc.format !== "goosy.knowledge_pack/1")
    fail(
      folder,
      'knowledge-pack.json format must be "goosy.knowledge_pack/1".',
    );
  if (!text(doc.name, 120))
    fail(folder, "knowledge-pack.json name must be 1 to 120 characters.");
  if (!text(doc.summary, 600))
    fail(folder, "knowledge-pack.json summary must be 1 to 600 characters.");
  const source = doc.source;
  if (!isRecord(source))
    return fail(
      folder,
      "knowledge-pack.json source must be one object: a pack is one document or one link (spec § 3). Several documents are a bundle of packs.",
    );
  const has = ["url", "file"].filter((key) => key in source);
  strict(
    folder,
    "knowledge-pack.json source",
    source,
    ["display_name", "summary", "kind", "ingestion_cadence", ...has],
    ["display_name", "summary", "kind", "ingestion_cadence"],
  );
  if (has.length !== 1)
    return fail(
      folder,
      "knowledge-pack.json source holds exactly one of url (a link) or file (a document under files/).",
    );
  for (const key of ["display_name", "summary", "kind", "ingestion_cadence"])
    if (!text(source[key], 600))
      fail(folder, `knowledge-pack.json source.${key} must be text.`);
  if (has[0] === "url") {
    try {
      new URL(source.url);
    } catch {
      fail(folder, "knowledge-pack.json source.url must be a full URL.");
    }
    return;
  }
  const path = source.file;
  const safe =
    typeof path === "string" &&
    path.length > 0 &&
    !path.includes("\\") &&
    path.split("/").every((s) => s !== "" && s !== "." && s !== "..");
  if (!safe)
    return fail(
      folder,
      "knowledge-pack.json source.file must be a path below files/.",
    );
  if (!existsSync(join(root, folder, "files", path)))
    fail(folder, `knowledge-pack.json source.file "${path}" is not in files/.`);
}

// Spec § 4: a bundle lists member packages. Members are known built kinds, never a bundle, and are listed in rank order.
const bundles = [];
function checkBundle(folder, doc, manifest) {
  strict(folder, "bundle.json", doc, ["format", "purpose", "install"], ["format", "install"]); // prettier-ignore
  if (doc.format !== "goosy.bundle/1")
    fail(folder, 'bundle.json format must be "goosy.bundle/1".');
  if ("purpose" in doc && doc.purpose !== "funnel")
    fail(
      folder,
      'bundle.json purpose, when given, must be "funnel" (spec § 4).',
    );
  if (!Array.isArray(doc.install) || doc.install.length === 0)
    return fail(
      folder,
      "bundle.json install must list at least one package folder.",
    );
  if (new Set(doc.install).size !== doc.install.length)
    fail(folder, "bundle.json names a package twice.");
  const members = [];
  for (const member of doc.install) {
    const safe =
      typeof member === "string" &&
      member !== "" &&
      member
        .split("/")
        .every((s) => SEGMENT.test(s) && s !== "." && s !== "..");
    if (!safe) {
      fail(
        folder,
        `bundle.json names "${String(member)}", which is not a folder inside the bundle.`,
      );
      continue;
    }
    const manifestPath = join(root, folder, member, MANIFEST);
    if (!existsSync(manifestPath)) {
      fail(
        folder,
        `bundle.json installs "${member}", which holds no ${MANIFEST}.`,
      );
      continue;
    }
    let inner;
    try {
      inner = JSON.parse(readFileSync(manifestPath, "utf8"));
    } catch {
      fail(
        folder,
        `bundle.json member "${member}" has a ${MANIFEST} that is not JSON.`,
      );
      continue;
    }
    const kind = KINDS[inner?.kind];
    if (kind === undefined) {
      fail(
        folder,
        `bundle.json member "${member}" has kind "${String(inner?.kind)}", which is not in goosy.template/1 (spec § 3).`,
      );
      continue;
    }
    if (kind.rank === null) {
      fail(
        folder,
        `bundle.json member "${member}" is a ${inner.kind}; a bundle holds packages, never another bundle.`,
      );
      continue;
    }
    if (!kind.built) {
      fail(
        folder,
        `bundle.json member "${member}" is kind "${inner.kind}", which is not built yet; Import would refuse the bundle. Leave it out until the spec marks it built.`,
      );
      continue;
    }
    members.push({
      member,
      kind: inner.kind,
      rank: kind.rank,
      needs: inner.needs,
    });
  }
  // The listed order must follow the install ranks; the order only breaks ties between equal ranks.
  for (let at = 1; at < members.length; at += 1) {
    const before = members[at - 1];
    const after = members[at];
    if (before.rank > after.rank)
      fail(
        folder,
        `bundle.json lists "${before.member}" (${before.kind}, rank ${before.rank}) before "${after.member}" (${after.kind}, rank ${after.rank}); ${after.kind} installs first, so list it first (spec § 4).`,
      );
  }
  bundles.push({ folder, manifest, members });
}

// The bundle's own needs are the union of its members', checked once every package has been read.
function checkBundleNeeds() {
  for (const { folder, manifest, members } of bundles) {
    if (!isRecord(manifest.needs)) continue;
    for (const key of ["connections", "connectors", "settings"]) {
      const union = [
        ...new Set(
          members.flatMap((m) =>
            isRecord(m.needs) && Array.isArray(m.needs[key])
              ? m.needs[key]
              : [],
          ),
        ),
      ].sort();
      const own = Array.isArray(manifest.needs[key])
        ? [...manifest.needs[key]].sort()
        : [];
      if (JSON.stringify(own) !== JSON.stringify(union))
        fail(
          folder,
          `needs.${key} should be ${JSON.stringify(union)}, the union of the members' (spec § 4).`,
        );
    }
  }
}

function checkPackage(folder) {
  packages += 1;
  const manifest = readJson(folder, MANIFEST);
  if (manifest === null) return;
  checkManifest(folder, manifest);
  const kind = KINDS[manifest.kind];
  if (kind === undefined)
    return fail(
      folder,
      `kind "${String(manifest.kind)}" is not in goosy.template/1 (spec § 3).`,
    );
  if (!kind.built)
    notes.push(
      `${folder === "" ? "." : folder}: kind "${manifest.kind}" is in the format but Import refuses it until it is built.`,
    );
  const doc = readJson(folder, kind.file);
  if (doc === null) return;
  scanForbidden(folder, kind.file, doc);
  if (!isRecord(manifest.needs) || !Array.isArray(manifest.needs.settings))
    return;
  // Import's own shapes (strict): the name and description live in the manifest, never here.
  if (manifest.kind === "app") {
    strict(folder, "app.json", doc, ["format", "starter"]);
    if (doc.format !== "goosy.app/1" || doc.starter !== "app_next")
      fail(folder, 'app.json must be { "format": "goosy.app/1", "starter": "app_next" }.');
  }
  if (manifest.kind === "site") {
    strict(folder, "site.json", doc, [
      "format",
      "category",
      "tags",
      "params_schema",
      "spdx_id",
      "upstream_repo",
      "upstream_commit",
      "license_file_path",
      "attribution",
    ]);
    if (doc.format !== "goosy.site/1")
      fail(folder, 'site.json "format" must be "goosy.site/1".');
  }
  scanSource(folder);
  if (manifest.kind === "connector") checkConnector(folder, doc, manifest);
  if (manifest.kind === "automation") checkAutomation(folder, doc, manifest);
  if (manifest.kind === "bundle") checkBundle(folder, doc, manifest);
  if (manifest.kind === "knowledge_pack") checkKnowledgePack(folder, doc);
  if (
    ["site", "app"].includes(manifest.kind) &&
    !existsSync(join(root, folder, "files"))
  )
    fail(folder, "a site or app package keeps its source under files/.");
}

const folders = manifestFolders();
if (folders.length === 0) problems.push(`No ${MANIFEST} found under ${root}.`);
for (const folder of folders) checkPackage(folder);
checkBundleNeeds();

for (const note of notes) console.log(`note   ${note}`);
for (const problem of problems) console.log(`FAIL   ${problem}`);
console.log(
  `${packages} package${packages === 1 ? "" : "s"} read from ${relative(process.cwd(), root) || "."}: ${problems.length === 0 ? "all pass." : `${problems.length} problem${problems.length === 1 ? "" : "s"}.`}`,
);
process.exit(problems.length === 0 ? 0 : 1);
