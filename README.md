<p align="center">
  <a href="https://goosybear.ai">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/goosy-logo-horizontal-light.svg">
      <img alt="Goosy Bear" src=".github/assets/goosy-logo-horizontal-dark.svg" width="300">
    </picture>
  </a>
</p>

<p align="center">
  <img alt="Templates. Take one. Make it yours. Share yours back. Goosy waves beside a shelf of folders: automations and connectors open now, emails, sites, apps, dashboards, data tables, pipelines and forms coming." src=".github/assets/templates-banner.png" width="100%">
</p>

<h3 align="center">Start from a working automation, not a blank page.</h3>

<p align="center">
  <a href="https://goosybear.ai/trial"><b>Get your free Golden Egg</b></a>
  &nbsp;·&nbsp;
  <a href="https://docs.goosybear.ai">Read the docs</a>
  &nbsp;·&nbsp;
  <a href="https://www.youtube.com/@quackyoureit">Watch on YouTube</a>
</p>

<br>

Goosy is the AI marketing teammate inside [Goosy Bear](https://goosybear.ai). Goosy writes, tests and runs the work that keeps a business moving: the estimate follow-up, the welcome series, the "tell me when a five-star review lands" alert. Somebody got each one working first.

This is the shelf where they land. Every template here was built in Goosy Bear, shared by the person who made it, and **read by a person on our team before it was listed**.

## What a template does for you

- **It already works.** An automation or a connector its maker has run for real, not a diagram of one.
- **It says what it needs up front.** Every template lists the connections, connectors and settings it needs before it can run, so nothing surprises you after you switch it on.
- **It becomes yours.** Taking one makes your own copy, pinned to the version you chose. It arrives switched off; you look it over and switch it on.
- **It never changes under you.** When a newer version is listed, Goosy tells you, and you decide whether to take it.
- **It is plain files.** A folder you can open, read, diff and keep.

## Take one

1. **Ask Goosy.** *"Find me a template for following up an estimate."* Goosy searches this shelf and shows you what fits.
2. **Or pick it yourself.** In Goosy Bear, open **Automations**, choose **From GitHub**, and name the folder, for example `automations/estimate-follow-up`.
3. **Check what it needs**, connect anything missing, and switch it on.

## Share one

Built something that works? Open it in Goosy Bear and choose **Share**. Our app opens a pull request here with your template in it; you never touch Git.

A pull request is a proposal, never a publish. We read it, ask if something is unclear, and list it when it is good. Sharing the same template again updates the pull request you already have open. The details are in [CONTRIBUTING](CONTRIBUTING.md).

## What is on the shelf

| Folder | What it holds | Status |
| --- | --- | --- |
| [`automations/`](automations/) | Work that starts by itself: on a schedule, when something happens, or when its address is called | **Open** |
| [`connectors/`](connectors/) | A connection to a service Goosy Bear does not reach on its own | **Open** |
| [`emails/`](emails/) | Emails and email flows | Coming |
| [`sites/`](sites/) | Sites and pages | Coming |
| [`apps/`](apps/) | Apps made in Splash Pad | Coming |
| [`dashboards/`](dashboards/) | Dashboards | Coming |
| [`data-tables/`](data-tables/) | Data tables | Coming |
| [`pipelines/`](pipelines/) | Sales pipelines | Coming |
| [`forms/`](forms/) | Forms | Coming |

Each kind opens here when Goosy Bear can make, share and import it.

## Inside a template

```
automations/estimate-follow-up/
├── goosy-template.json     what it is and what it needs
└── automation.json         the automation itself
```

```json
{
  "format": "goosy.template/1",
  "kind": "automation",
  "name": "Estimate follow-up",
  "version": "1.2.0",
  "description": "Nudges a lead after an estimate goes out. Stops the moment they reply.",
  "needs": {
    "connections": ["gmail"],
    "connectors": [],
    "settings": ["stage:Estimate sent"]
  }
}
```

A template names a connection; it never carries one. No keys, tokens or customer data ever live here.

## New to Goosy Bear?

Goosy Bear is your AI marketing team: posts, sites, emails, ads and the follow-up in between, built around your brand. You decide. Goosy does.

- **[Get your Golden Egg](https://goosybear.ai/trial)**, a free growth plan for your brand, hatched in about two minutes. No card, nothing to install.
- **[Get Goosy on your side](https://goosybear.ai/sign-up)** at goosybear.ai.
- **[Read the docs](https://docs.goosybear.ai)**, starting with [Automations](https://docs.goosybear.ai/work/automations).
- **[Watch Goosy work](https://www.youtube.com/@quackyoureit)** on YouTube, and follow along on [Instagram](https://www.instagram.com/quackyoureit/), [LinkedIn](https://www.linkedin.com/company/143542990), [Facebook](https://www.facebook.com/profile.php?id=61593655926298) and [X](https://x.com/Quackyoureit).

## Licence

[MIT](LICENSE). Sharing a template licenses it to this library under the same terms.

<br>

<p align="center">
  <a href="https://goosybear.ai">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/quack-youre-it-reverse.png">
      <img alt="Quack. You're it." src=".github/assets/quack-youre-it.png" width="140">
    </picture>
  </a>
</p>
