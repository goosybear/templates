# The template spec: `goosy.template/1`

This is the format every Goosy Bear template is saved in. A template that follows it can be saved from a workspace to your GitHub repository, imported back into any workspace of any of your companies, updated by version, and shared. Everything here is checked when you import: a template that breaks it is refused, by name, and nothing is written.

You do not need Goosy Bear's code to follow it. Read this page, copy an example from `example-workspace`, and run the checker (`node scripts/check-templates.mjs`).

## 1 A package

A package is a folder holding `goosy-template.json` (the manifest) and one document for its kind. A repository root is one package, or holds many package folders at any depth. Your templates repository is usually one folder per template workspace, and each template workspace folder holds the packages that make it.

```json
{
  "format": "goosy.template/1",
  "kind": "automation",
  "name": "Lead tagging",
  "version": "1.2.0",
  "description": "Tag each new lead twice",
  "needs": { "connections": ["gmail"], "connectors": [], "settings": ["stage:Sales/Qualified"] }
}
```

| Field | Rule |
| --- | --- |
| `format` | Always `goosy.template/1`. |
| `kind` | One of the kinds in section 3. |
| `name` | 1 to 120 characters. |
| `version` | `x.y.z`, numbers only. Saving from Goosy Bear writes the next minor of the newest version your repository holds; a new package starts at `1.0.0`. When you edit by hand, raise the version in the same commit: copies marked Auto-update take a new version, and a changed folder with the same version is not an update. |
| `description` | Up to 600 characters, or `null`. |
| `needs` | What a copy must have before it runs. Three lists of names: `connections`, `connectors` and `settings` (written `<what>:<name>`). Import checks them and refuses by name. |

A kind adds its own document, and files under `files/` where section 3 says so. It never changes the manifest. No other field is allowed in the manifest.

Folder names use letters, digits, dot, dash and underscore.

## 2 What never travels

No document carries any of these:

- a row id, a company id or a workspace id;
- a credential, key, token or secret;
- the provider's own id for a row;
- a person's or a prospect's data;
- a counter, a cache or a timestamp.

A reference to another row travels by name, never by id: `{ "connector": ... }`, `{ "board": ... }`, `{ "table": ... }`, `{ "definition": ... }`, and a pipeline stage as `{ "pipeline": ..., "name": ... }`. Import rebinds each name to the row of that name in the workspace it lands in, or refuses and says which name it could not find.

A connector names how it signs in and never holds the key. Whoever deploys the template enters the key in the connect sheet.

The checker flags ids and credential-shaped values. It cannot know a client's private details, so read each file before you commit it: a client's name, address or price list does not belong in a template.

## 3 The kinds

"Built" means the app can export and import the kind today. A kind that is not built is part of the format, so you can write to it now, but Import refuses it until it is built. Automations and connectors import for everyone; the other built kinds import as Agency templates roll out to your account. The Templates tab shows which kinds Import accepts; this table was read off the kind registry on 2026-12-12.

| Kind | Document | Built |
| --- | --- | --- |
| `automation` | `automation.json` | yes |
| `connector` | `connector.json` | yes |
| `site` | `site.json` and `files/` | yes |
| `app` | `app.json` and `files/` | yes |
| `dashboard` | `dashboard.json` | yes |
| `email` | `email.json` | yes |
| `email_sequence` | `email-sequence.json` | yes |
| `cold_outreach_sequence` | `cold-outreach-sequence.json` | yes |
| `form` | `form.json` | yes |
| `pipeline` | `pipeline.json` | yes |
| `video_look` | `video-look.json` and `files/` | yes |
| `image_style` | `image-style.json` and `files/` | yes |
| `knowledge_pack` | `knowledge-pack.json` and `files/` | yes |
| `video_style` | `video-style.json` | yes |
| `artifact_template` | `artifact-template.json` | yes |
| `posting_cadence` | `posting-cadence.json` | yes |
| `ad_campaign` | `ad-campaign.json` | yes |
| `custom_fields` | `custom-fields.json` | yes |
| `smart_list` | `smart-list.json` | yes |
| `bundle` | `bundle.json` | yes (section 4) |

Each document opens with its own `format`, `goosy.<kind>/1` unless a row below names another.

**automation** (`revastack.automation-definition/1`). The easiest way to write one is to build it in Goosy Bear, save it to your repository, and edit the file. `definition` (`key`, `display_name`, `description`); `version` (`steps`, `edges`, `trigger_config`, `metadata`, `template_parameters`, `review_gated`); an optional `callable` (`input_schema`, `output_schema`); and `requires`, the names it needs from the workspace it lands in (`connections`, `connector_tools`, `call_hosts`, `callees`, `jobs`, `boards`, `tables`, `stages`, `documents`). Leave out the `source` pointer a Goosy Bear export carries. The manifest's `needs` is derived from `requires`: `connections` takes the connections and each call host as `host:<name>`; `connectors` takes the connector tools; `settings` takes each callee, board, table, stage, document and job as `automation:`, `board:`, `table:`, `stage:`, `document:` and `job:` plus its name. A field outside the shape is refused.

**connector** (`goosy.connector/1`). `kind` (`mcp` or `openapi`), `display_name`, `endpoint_url`, `spec_url`, `spec_operation_ids`, `auth_mode`, `auth_header_name`, `docs_url`, `docs_llms_url`; every field present, `null` where it has no value. `auth_mode` is one of `none`, `api_key`, `bearer`, `oauth2_authorization_code`, `oauth2_client_credentials` or `mcp_oauth`. Its manifest `needs.settings` is `["credential:<auth_mode>"]`, or empty for `none`. An API description that was uploaded rather than linked cannot travel: link to it with `spec_url`. A credential field is refused.

**site.** `site.json`: `format` (always `goosy.site/1`), `category` (or `null`), `tags`, `params_schema` (the Brand Kit slots the copy fills), and the licence provenance (`spdx_id`, `upstream_repo`, `upstream_commit`, `license_file_path`, `attribution`, each `null` when the site is wholly your own). The name and description are the manifest's. `files/`: the site's source tree, an Astro project and its deploy manifest, as the Sites App pushes it. The files travel; the storage key, hostname, publish state and GitHub link of the source site never do.

**app.** `app.json`: `{ "format": "goosy.app/1", "starter": "app_next" }`, the starter the app grew from; the name and description are the manifest's. `files/`: the project's source files. `brand/` is refilled from the Brand Kit of the workspace that receives the copy; no environment value and no database content travels (database migrations travel as files).

**dashboard.** `name`, `canvas_state`, `tags`, and `tiles`: each a widget's `widget_kind`, `title`, `spec` and `brief`, its placement (`position`, `sort_order`, `role`) and its `binding`. A tile's reference to a data table, an automation or a pipeline stage travels by name; the tile imports unbound.

**email.** `name`, `kind` (`sequence`, `weekly_campaign` or `one_off`), and the current version's `subject`, `mjml_source` and `content`. Brand tokens (`{{brand.*}}`) stay tokens and resolve in the workspace that receives the copy. History, rendered HTML and the provider's template id do not travel.

**email_sequence.** The sequence is an automation whose steps name their message. `email-sequence.json`: `automation` (an automation document as above) and `messages`, keyed by step key, each with `channel`, `subject`, `preview_text`, `words`, `look`, `layout_source` and `button_styles`. `reply_to`, `cc` and `bcc` stay empty: they hold your own addresses.

**cold_outreach_sequence.** `name`, `steps` (up to 10, each `subject`, `body`, `wait_days`) and `schedule` (`timezone`, `days`, `start`, `end`, `daily_per_mailbox`). Merge fields stay as `{{first_name}}` tokens. No prospect, mailbox, provider, campaign id or postal address travels.

**form.** `name`, `form_key`, `fields` (each `key`, `label`, `kind`, `required`), `consent_text`, `submit_label`, `success_message`, `turnstile`, and `entry_points` (each `variant`, `label`, `done_label`, `variant_fields`). `form_key` and field keys travel as names, since automations start on them. The snippet key and allowed origins are minted for the copy.

**pipeline.** `name`, `entry_stage` (a stage name), `stages` (each `name`, `position`, `is_terminal`, `terminal_outcome`, `stuck_after_days`, `win_chance_pct`, `handed_off`, and `guidance` as text items) and `lost_reasons` (names in order). Stage names are unique within a pipeline, because other kinds name a stage by them.

**video_look.** `video-look.json`: `name`, `look`, `pick_when`, `dimensional`, `spec`, `prose`, `stage`, `examples`, `design_md`, `workflow`, `origin` with `base_look` (a name), and the licence provenance. `files/`: the look's folder (its `FRAME.md`, `STAGE.md`, examples and runtime scripts).

**image_style.** `image-style.json`: `name`, `note`. `files/`: the one picture the style is.

**knowledge_pack.** A pack is one source: one document or one link. `knowledge-pack.json`: `name`, `summary`, and `source`, an object with `display_name`, `summary`, `kind`, `ingestion_cadence`, and either `url` (a link) or `file` (a path under `files/`), never both. Several documents travel as a bundle of packs, one pack each. Goosy Bear indexes the source in the workspace that receives the pack; no chunk or embedding travels.

**video_style.** `name`, `title`, `summary`, `pick_when`, `grammar`, `origin` and `base_style` (a name). A copy starts at its own first revision.

**artifact_template.** `name`, `kind`, `spec` and `params_schema`. `sample` never travels: it holds a workspace's filled values.

**posting_cadence.** `name`, `description`, and `slots` in order, each with its `destination` (a name, rebound in the workspace that receives it), timing, format and approval fields. Whether the cadence is the workspace's default or active is the target's to set.

**ad_campaign.** A campaign, its `ad_sets` and their `ad_creatives`: names, objective, targeting, and the creative slots. A budget, bid, ad account, audience built from real people, launch state or provider id never travels.

**custom_fields.** `fields` in order, each with `entity`, `field_type`, `label`, `merge_key`, `field_group`, `is_required`, `options` and `show_on_card`. `merge_key` travels as a name, since other kinds name a field by it.

**smart_list.** A saved list: `name`, `filters.rules`, `sort` and `columns`. A rule's field, tag, form, calendar or pipeline travels by name; the list's members never do.

## 4 A bundle

A bundle is a `bundle` package: its manifest, and `bundle.json` listing the packages it holds. It holds any subset of kinds, from one package up to a whole template workspace. A template workspace folder is usually one bundle. Deploying a bundle installs its members into a new template workspace or an existing client workspace.

```json
{
  "format": "goosy.bundle/1",
  "install": ["pipelines/sales", "connectors/northwind-orders", "automations/lead-tagging"]
}
```

- Each entry is a package folder below the bundle's own folder, named once, holding a package of any kind but `bundle`.
- Install order is data. Members install by their kind's rank, lowest first: `custom_fields` (0); then `form`, `pipeline` and `smart_list` (1), which name fields; then every other kind (2); then `automation`, `email_sequence`, `cold_outreach_sequence` and `dashboard` (3), which run on the rest. The order you list only breaks a tie between equal ranks, so list a package a same-rank package depends on first. The checker wants the list in rank order, so the file reads the way it installs.
- A deploy matches by name. A member whose kind the target workspace already holds under the member's name is kept as it is, never overwritten, and reported; only missing members are added. A second deploy is harmless and a client's own edits stay theirs. Taking a newer version of a deployed copy is Auto-update, not a second deploy.
- A bundle holds only built kinds. Leave an unbuilt kind out until the table in section 3 says it is built.
- The bundle's own `needs` is the union of its members'. Its version moves when any member's does.
- `purpose` is optional. A funnel template is a bundle with `"purpose": "funnel"`, holding its parts' packages (site, form, email sequence, automations); Goosy Bear lists funnel templates by it, and starting a funnel from one deploys the bundle.

`example-workspace` is a bundle of a connector and an automation.
