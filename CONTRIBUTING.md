# Sharing a template

Thanks for putting one on the shelf. Somebody is about to skip a blank page because of you.

## The easy way

Open the template in [Goosy Bear](https://goosybear.ai) and choose **Share**, or, for a whole template workspace, **Submit to Goosy Bear** in the Templates tab. Our app opens a pull request here for you, with the template, its version and what it needs already filled in. Share the same template again and it updates the pull request you already have open.

Building templates for yourself or your clients, not for this shelf? That is a different flow: copy the [starter](starter/) into your own private repository (`npx degit goosybear/templates/starter my-templates`).

You can also open a pull request by hand. The rest of this page is what it needs to hold.

## What a template is

One folder, inside the folder for its kind, holding `goosy-template.json` and the document for its kind:

```
automations/<name>/
├── goosy-template.json
└── automation.json
```

`goosy-template.json` says what the template is:

| Field | What goes in it |
| --- | --- |
| `format` | `goosy.template/1` |
| `kind` | The kind, such as `automation`, `site` or `email` |
| `name` | A plain name a person would search for: "Estimate follow-up", not "Flow 3" |
| `version` | Like `1.2.0`. A change that someone's copy would notice gets a new version |
| `description` | One or two sentences: what it does, for whom, and when it stops |
| `needs` | The `connections`, `connectors` and `settings` a copy must have before it runs. Empty lists are fine |

Every kind, its document and what never travels are in [the template spec](starter/docs/template-spec.md). Before you open the pull request, run the checker on your folder and fix every `FAIL` line:

```bash
node starter/scripts/check-templates.mjs automations/<name>
```

## What we check before listing

A person on our team reads every pull request. We list a template when:

- **It does what its description says**, and its name and description are plain and specific.
- **Its needs list is complete.** Nobody should find a missing connection after they switch it on.
- **It holds nothing private.** No credentials, keys, tokens, customer data or personal data. A template names a connection; it never carries one.
- **A code step does only what it says it does.**
- **It is not already here.** If it improves one that is, we will suggest making it that template's next version.

We may ask for a change, and we may say no. Either way you will hear it on the pull request.

## Something wrong with a listed template?

[Tell us it is broken](https://github.com/goosybear/templates/issues/new?template=broken-template.yml), or [ask for one that does not exist yet](https://github.com/goosybear/templates/issues/new?template=template-request.yml).

## Licence

By opening a pull request you license your template to this library under the repository's [MIT licence](LICENSE), so anyone can take it and make it theirs.
