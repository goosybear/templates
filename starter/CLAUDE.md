# Agency templates repository

This repository holds an agency's Goosy Bear templates, one folder per template workspace. Each template is a package in the `goosy.template/1` format.

- Read `docs/template-spec.md` before you write or change any template. Sections 1 and 2 apply to every kind.
- Start with the `build-a-template` skill. It names the skill for each kind: app, site, automation, connector and bundle (`build-a-bundle`).
- A bundle holds only built kinds, listed in install-rank order (spec section 4).
- Run `node scripts/check-templates.mjs` before every commit. Done means it prints `all pass.`
- Copy a layout from `example-workspace`; do not invent one.
- Put no id, key, token, client name, address or personal data in any file.
