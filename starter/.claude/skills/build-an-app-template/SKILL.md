---
name: build-an-app-template
description: Build or update an app template (kind app) - a client application as a Next.js project that Goosy Bear deploys into a client workspace as that client's own coding project. Use when asked to make, template or save a custom app, a client portal or a dashboard-style web app as a template.
---

Read `build-a-template` and spec sections 1 to 3 first. An app package is `goosy-template.json`, `app.json` and `files/`.

## Layout

```
<template-workspace>/apps/<app-name>/
  goosy-template.json    kind "app"
  app.json               { "format": "goosy.app/1", "starter": "app_next" }
  files/                 the whole project: package.json, source, migrations
```

## Steps

1. Build the app as an ordinary project inside `files/`. Start from the Goosy Bear app starter (`app_next`, named in `app.json`), so the deploy knows its shape. Its scripts are the contract: `build` builds and `check` runs lint and typecheck. Both pass before you commit.
2. Keep brand out of the code. Colours, fonts, logo and the company name come from `brand/`, which Goosy Bear refills from the receiving workspace's Brand Kit. Read from `brand/`; never hard-code a client's look.
3. Keep every environment value out. Commit an example file listing the variable names and no values; no `.env`, no key, no database URL.
4. Keep every database row out. Schema changes travel as migration files; seed rows stay out unless they are plainly sample content with no real person in them.
5. Write `app.json` as `{ "format": "goosy.app/1", "starter": "app_next" }`. The name and the description (what it is for, in one sentence an account manager could read) go in the manifest.
6. Write `goosy-template.json` with kind `app`. Needs: the connections the app calls (for example `gmail`) and `settings` for what it reads by name.
7. Run `check-a-template`. Done when it prints `all pass.`, and a fresh clone of `files/` builds with `build` and `check`.

## Quality

An agency's client sees this app. It fills its page, has a clear hierarchy and one coherent look made from the Brand Kit, with real empty and error states, not a scaffold. Open it in a browser at phone and desktop widths before you commit, and fix what a client would notice.
