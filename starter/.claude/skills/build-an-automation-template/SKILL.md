---
name: build-an-automation-template
description: Build or update an automation template (kind automation) - a trigger and steps that run in a client workspace. Use when asked to make, template, save or edit an automation, a follow-up, a reply rule or a lead-handling flow as a template.
---

Read `build-a-template` and spec sections 1 to 3 first. An automation package is `goosy-template.json` and `automation.json`. The kind is built: Import accepts it today.

## Steps

1. Build the automation in a Goosy Bear workspace, test it there, then save it to this repository from Goosy Bear. Edit the saved `automation.json` rather than writing steps from nothing: step shapes are exact and a field outside the shape is refused.
2. Delete the `source` pointer the export carries. A package holds the definition only.
3. Check `requires`: it names every connection, connector tool, call host, called automation, job, board, table, stage and document the steps use, by name. A step that names something `requires` does not list is a bug in the template.
4. Copy the manifest's `needs` from `requires`, exactly as spec section 3 derives it. `check-a-template` checks the two agree.
5. Name rows. A call to another automation is `{ "definition": "<its key>" }`, a table is `{ "table": "<its name>" }`, and a stage is `{ "pipeline": "...", "name": "..." }`. An automation that runs another lists it under `callees`, and the called template installs first (it has the same install rank, so list it earlier in `bundle.json`, where the bundle's order breaks the tie).
6. Write the description for the person who deploys it: what starts it, what it does, what still comes to a human.
7. Run `check-a-template`. Done when it prints `all pass.`, and a test import into an empty workspace succeeds or refuses by name the one thing the manifest says is needed.

## Example

`example-workspace/automations/thank-five-star-reviews` is a one-step automation with no needs. Read its two files side by side to see `requires` and `needs` agree.
