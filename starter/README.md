# Goosy Bear templates starter

The starting repository for your own Goosy Bear templates: the apps, sites, automations, connectors and the rest you build once and deploy into any workspace you run, your own companies' or your clients'. It comes with the format spec, skills for a local coding agent (Claude Code), a worked example and a checker. It stays yours and stays private; listing a template publicly is a separate step ([Submit one](https://github.com/goosybear/templates#submit-one-to-the-public-shelf)).

## Start in ten minutes

1. Copy the starter and run the checker on the example:

   ```bash
   npx degit goosybear/templates/starter my-templates
   cd my-templates
   node scripts/check-templates.mjs
   ```

   You should see `3 packages read from .: all pass.` Once the Goosy Bear CLI ships, `npx goosybear init` does this step.
2. Push it to a new private repository in your GitHub organization, named `templates`:

   ```bash
   git init && git add . && git commit -m "Start from the Goosy Bear starter"
   gh repo create <your-org>/templates --private --source . --push
   ```
3. In Goosy Bear, install the Templates GitHub App on that organization and connect the repository. An agency's connection belongs to the agency, so every company it manages can use it.
4. In Goosy Bear, open the Templates tab. The examples appear. Import one into a test workspace to see what a deploy does.
5. Open the repository in Claude Code, or any agent that reads `.claude/skills`, and ask for the template you need, for example: "Build a roofing quote-request app as a template." The agent reads `CLAUDE.md`, the spec and the matching skill.

## What is inside

| Path | What it is |
| --- | --- |
| `docs/template-spec.md` | The format, `goosy.template/1`, in plain terms: the manifest, what never travels, every kind, the template workspace. |
| `.claude/skills/` | Skills for your local agent: `build-a-template` (start here), then `build-an-app-template`, `build-a-site-template`, `build-an-automation-template`, `build-a-connector-template`, `build-a-bundle` and `check-a-template`. |
| `example-workspace/` | One template workspace as a bundle of an automation and a connector. Copy its layout. |
| `scripts/check-templates.mjs` | The checker. No install; needs Node 20 or newer. |
| `scripts/check-templates.test.mjs` | The checker's own cases, `node --test scripts/`: what it refuses and accepts in a bundle. |
| `CLAUDE.md` | The short instruction your agent reads first. |

## How your repository is laid out

One folder per template workspace (Dental, Roofer, Restaurant), and inside it one folder per package:

```
dental/                       goosy-template.json, bundle.json (the template workspace)
  apps/patient-portal/          goosy-template.json, app.json, files/
  sites/clinic-site/            goosy-template.json, site.json, files/
  automations/recall-reminder/  goosy-template.json, automation.json
  connectors/practice-api/      goosy-template.json, connector.json
```

Each template workspace folder shows in Goosy Bear as a workspace in your Templates company. Delete `example-workspace` when you have your own.

## Day to day

1. Edit with your agent, or save a template from a workspace in Goosy Bear and edit the file it wrote.
2. Run `node scripts/check-templates.mjs` and fix every `FAIL` line.
3. Raise the template's `version` and commit. A pull request is a good place for a teammate to read it.
4. Merge. Companies with a copy marked Auto-update take the new version; the rest show Update available.

You can also open a template workspace from the Templates tab with Open in GitHub, or use Copy prompt for local agent to start an agent in the right folder with the right spec.

## Which kinds work today

Every kind in the spec's table imports: automations and connectors for everyone, the rest as Agency templates roll out to your account. The Templates tab always shows what Import accepts.

## Rules that keep a template safe to deploy

- A template carries no id, key, token, password, client name, address or personal data. A connector names how it signs in; the person who deploys it enters the key.
- A reference to a board, table, connector or stage is its name, never its id.
- Your client's content stays in the client's workspace.

## Want a template on the public list

That is the other flow, and it is optional. Use Submit to Goosy Bear on a template workspace in the Templates tab; it opens a pull request on [goosybear/templates](https://github.com/goosybear/templates), and a person on our team reviews it there. Nothing in this repository becomes public unless you submit it.
