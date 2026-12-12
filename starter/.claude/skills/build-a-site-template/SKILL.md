---
name: build-a-site-template
description: Build or update a site template (kind site) - a website as an Astro project whose copy is filled from the receiving workspace's Brand Kit. Use when asked to make, template or save a client website, a landing page set or a site design as a template.
---

Read `build-a-template` and spec sections 1 to 3 first. A site package is `goosy-template.json`, `site.json` and `files/`.

## Layout

```
<template-workspace>/sites/<site-name>/
  goosy-template.json    kind "site"
  site.json              format, category, tags, params_schema, licence provenance
  files/                 the Astro project and its deploy manifest, as the Sites App pushes it
```

## Steps

1. Save a site from the Sites App to the repository, then edit its files, or write the Astro project in `files/` yourself in the same shape. The deploy manifest the Sites App pushes stays in `files/` unchanged.
2. Make every visible word a slot. The site's copy comes from the content the receiving workspace's Brand Kit fills: list each slot in `params_schema` with a plain description, and write no client's real name, phone number, address or price in a page.
3. Declare every image as a slot too. A photo of a real client's premises stays out; use a plain placeholder the slot replaces.
4. Write `site.json` with `format` `goosy.site/1`, its `category`, `tags` and `params_schema`, and the licence provenance (`spdx_id`, `upstream_repo`, `upstream_commit`, `license_file_path`, `attribution`) when the design builds on someone else's work, keeping their licence file in `files/`. Use `null` where the site is wholly your own. The name and description go in the manifest, not here.
5. Leave out what belongs to the source site: its storage key, hostname, publish state and GitHub link.
6. Write `goosy-template.json` with kind `site`. Needs: the settings the site reads by name (a form, for example).
7. Run `check-a-template`. Done when it prints `all pass.` and the Astro project builds from a fresh clone of `files/`.

## Quality

A visitor judges the site in seconds. It needs a hero with a specific promise, one layout idea carried across pages, real section variety, and copy slots written so that filled-in text reads as that client's own. Open the built site at phone and desktop widths with sample content in the slots, and fix what looks generic.
