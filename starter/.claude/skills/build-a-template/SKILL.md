---
name: build-a-template
description: Start here to make or change any Goosy Bear template in this repository - choose the kind, place its folder, write the manifest, set needs and version, then check it. Use when asked to add, edit, copy or version a template, or when unsure which kind a piece of client work is.
---

A template is a package: a folder with `goosy-template.json` and one document for its kind. The format is in `docs/template-spec.md`; read its sections 1 and 2 first.

## Choose the kind

| The work is | Kind | Skill |
| --- | --- | --- |
| a client app (a Next.js project) | `app` | `build-an-app-template` |
| a website (an Astro project) | `site` | `build-a-site-template` |
| something that runs on a trigger | `automation` | `build-an-automation-template` |
| a way to reach an outside API or MCP server | `connector` | `build-a-connector-template` |
| a group of templates deployed together, or a whole template workspace | `bundle` | `build-a-bundle` |
| any other kind in the spec | read its paragraph in spec section 3 | none yet: write the manifest and the one document it names |

Import accepts only the kinds the spec marks built. Write an unbuilt kind to the spec anyway; it waits in the repository and Import names the kind it refused.

## Steps

1. Pick the template workspace folder (Dental, Roofer, Restaurant). One folder per template workspace; reuse one that exists. `example-workspace` shows the layout: `<kind plural>/<template-name>/`. A template workspace folder is a bundle: add the new package to its `bundle.json` (`build-a-bundle`).
2. Make the package folder named from the template's name: lower case, words joined by dashes.
3. Write the kind's document first, then `goosy-template.json`. A new package is version `1.0.0`; an edit to a package that exists raises its version by a minor, or a major for a change that breaks copies already deployed.
4. Fill `needs` from what the document names (each kind's skill says how). A copy needs nothing the manifest does not list.
5. Remove what never travels (spec section 2): ids, keys, tokens, client names and addresses, prospect data.
6. Run the `check-a-template` skill. Done when it prints `all pass.`
7. Commit one template per commit, with the name and version in the message. A push to the default branch is what the Templates tab reads.

## Rules

- Name rows, never id them: a reference to a board, table, connector, automation or stage is its name.
- Change an existing template's behaviour by editing its document and raising its version. A second template with a new name is for a different purpose.
- Keep a template general. A client's own content goes in the client's workspace after deploy.
