---
name: check-a-template
description: Check every template package in this repository against the goosy.template/1 format before committing or pushing. Use after writing or changing any template, before every commit, and when an import in Goosy Bear refused a template.
---

Run from the repository root:

```bash
node scripts/check-templates.mjs
```

Pass a folder to check one template workspace: `node scripts/check-templates.mjs <folder>`. It needs Node 20 or newer and installs nothing.

## Reading the result

- `all pass.` and exit 0: every manifest is well formed, each document exists and has the kind's fields, no id or credential-shaped value was found, and `needs` agrees with the document.
- `FAIL <folder>: <what>`: fix that line in that folder, then run it again. Each line names the file and the field.
- A bundle is checked too: an unknown kind, a member of a kind that is not built, a member listed before a kind that installs first, and `needs` that is not the union of its members' each print a `FAIL` line naming the member.
- `note`: the kind is in the format but not built yet. It is not an error; Import refuses that package until the kind is built.

The checker catches what Import would refuse. It does not know your client's private details, so read each file once for names, addresses and prices that belong to a client. Import in Goosy Bear is the final check: after a push, open the Templates tab and import the template into a test workspace.

If the checker and Import disagree, trust Import and report the template and the message it gave to Goosy Bear.
