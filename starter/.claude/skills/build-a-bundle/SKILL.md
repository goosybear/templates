---
name: build-a-bundle
description: Build or change a bundle - a group of templates deployed together, from one package up to a whole template workspace such as Dental or Roofer. Use when asked to group templates, make a template workspace, deploy several templates at once, or add a template to a bundle.
---

Read `build-a-template` and spec sections 1, 2 and 4 first. A bundle is a package of kind `bundle`: `goosy-template.json` and `bundle.json`. Its members are other packages in folders below it.

## Steps

1. Build and check each member first, with its own skill. A bundle holds finished packages.
2. Keep to built kinds. The table in spec section 3 says which are built; a bundle with a member of an unbuilt kind is refused, and so is the checker. Leave that member out until its kind is built.
3. Put the members in folders below the bundle's folder, as `example-workspace` does (`<kind plural>/<template-name>/`). A bundle never holds another bundle.
4. Write `bundle.json`: `format` `goosy.bundle/1` and `install`, each member's folder once.
5. List the members in rank order. Goosy Bear installs by the kind's rank, lowest first, whatever order you list:

   | Rank | Kinds |
   | --- | --- |
   | 0 | `custom_fields` |
   | 1 | `form`, `pipeline`, `smart_list` |
   | 2 | `connector`, `site`, `app`, `email`, `image_style`, `video_look`, `video_style`, `knowledge_pack`, `artifact_template`, `posting_cadence`, `ad_campaign` |
   | 3 | `automation`, `email_sequence`, `cold_outreach_sequence`, `dashboard` |

   A kind installs after the kinds it names: fields first, then the pipelines, forms and lists that name them, then the rest, then what runs on all of it. Your listed order breaks a tie between equal ranks only, so put first a member that another of the same rank needs, such as an automation that another automation calls.
6. Write `goosy-template.json` with `kind` `bundle`. Its `needs` is the union of its members' `needs`, each list sorted and without repeats. Its version is `1.0.0` for a new bundle, and rises with any member's version.
7. Run `check-a-template`. Done when it prints `all pass.` A `note` that the `bundle` kind is not built yet is expected until Import accepts it.

## What a deploy does

A deploy matches by name. A member whose name the target workspace already holds, in the same kind, is kept as it is and reported. Only what is missing is added, so a second deploy changes nothing and a client's own edits stay theirs. Write a bundle so that is safe: a member needs only what its manifest names, and it expects nothing of an earlier deploy.

## One document, many documents

A knowledge pack is one document or one link. For several documents, make one `knowledge_pack` package each and list them all in the bundle.

## Example

`example-workspace` is a bundle of a connector (rank 2) and an automation (rank 3), listed in that order. Read its `bundle.json` and `goosy-template.json` together to see `install` and the union of `needs`.
