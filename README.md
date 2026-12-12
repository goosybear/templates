<p align="center">
  <a href="https://goosybear.ai">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/goosy-logo-horizontal-light.svg">
      <img alt="Goosy Bear" src=".github/assets/goosy-logo-horizontal-dark.svg" width="300">
    </picture>
  </a>
</p>

<p align="center">
  <img alt="Go-to-market, as code. Templates for the whole funnel, made by the people who run it. Use one, build your own, share it, we publish the best. Goosy sits with a laptop beside a templates folder of sites, forms, emails, pipelines, automations and dashboards." src=".github/assets/templates-banner.png" width="100%">
</p>

<h3 align="center">The code-driven go-to-market community.</h3>

<p align="center">
  <a href="#build-your-own-in-your-own-private-repo"><b>Build your own</b></a>
  &nbsp;·&nbsp;
  <a href="#submit-one-to-the-public-shelf"><b>Submit one</b></a>
  &nbsp;·&nbsp;
  <a href="https://goosybear.ai/trial">Get your free Golden Egg</a>
  &nbsp;·&nbsp;
  <a href="https://docs.goosybear.ai">Docs</a>
</p>

<br>

**[Goosy Bear](https://goosybear.ai) is your AI marketing team.** Goosy plans the week, writes the posts, emails and ads, builds the site and the forms behind it, works the pipeline those forms fill, and follows up every lead until it closes or says no. You decide. Goosy does.

Every piece of that go-to-market saves as a plain folder: a landing page, the form on it, the pipeline it feeds, the five-email follow-up, the automation that tags a hot lead, the dashboard that shows whether any of it worked. A folder you can version, diff, review, copy and hand to a coding agent. Go-to-market, as code.

This repository is where those folders meet.

- **Use one.** Start from something that already works, made by someone who runs it for real.
- **Build your own.** Keep your playbook in your own private repo, built with your own agent, and deploy it into every workspace you run.
- **Share one.** Built something good? Send it here as a pull request.
- **We publish the best.** A person on our team reads every submission. The good ones go on the shelf for everyone.

## On the shelf

| Folder | What it holds | Templates |
| --- | --- | --- |
| [`sites/`](sites/) | Landing pages and whole small-business sites, filled from your Brand Kit | 11 |
| [`emails/`](emails/) | Welcome series, win-backs, the monthly note people open | 16 |
| [`automations/`](automations/) | Work that starts by itself: on a schedule, on an event, or when called | 2 |
| [`video-looks/`](video-looks/) | The look of a film: its type, colour and shapes | 15 |
| [`video-styles/`](video-styles/) | How a film is told and cut: the explainer, the before-and-after, captions first | 30 |
| [`artifact-templates/`](artifact-templates/) | Saved charts and print layouts | 1 |
| [`connectors/`](connectors/) | A connection to a service Goosy Bear does not reach on its own | first one wanted |
| [`forms/`](forms/) · [`pipelines/`](pipelines/) · [`dashboards/`](dashboards/) | The middle of the funnel: capture, stages, the numbers | first ones wanted |
| [`apps/`](apps/) · [`data-tables/`](data-tables/) | Small apps and ready-made tables | first ones wanted |

## Use one

1. **Ask Goosy.** *"Find me a template for following up an estimate."* Goosy searches this shelf and shows you what fits.
2. **Or pick it yourself.** In Goosy Bear, open **Automations**, choose **From GitHub**, and name the folder, for example `automations/thank-5-star-reviews`.
3. **Check what it needs**, connect anything missing, and switch it on.

Taking one makes your own copy, pinned to the version you chose. It arrives switched off, and it never changes under you: when a newer version is listed, Goosy tells you and you decide.

## Two ways to work with templates

They are separate, and you can do either without the other.

| | [Build your own](#build-your-own-in-your-own-private-repo) | [Submit one](#submit-one-to-the-public-shelf) |
| --- | --- | --- |
| **Where it lives** | Your own private GitHub repo | Here, in public |
| **Who sees it** | You, your team, and the workspaces you deploy it to | Everyone |
| **Who approves it** | You | A person on our team |
| **What it is for** | Your playbook, reused across your brands or your clients | Giving a template that works to everyone else |

### Build your own, in your own private repo

For a company with more than one brand, an agency running many clients, or anyone who wants their go-to-market in Git. Copy the starter:

```bash
npx degit goosybear/templates/starter my-templates
```

<sub>Coming soon: `npx goosybear init` does the same, once the Goosy Bear CLI ships.</sub>

1. **Push it** to a private repository in your own GitHub organization.
2. **Connect it.** In Goosy Bear, install the Templates GitHub App on that organization and pick the repository.
3. **Build with your agent.** Open the folder in Claude Code, or any agent that reads `.claude/skills`, and ask: *"Build a roofing quote-request funnel as a template."* The skills walk it through the format.
4. **Check, commit, deploy.** Run `node scripts/check-templates.mjs`, raise the version, merge. Goosy Bear syncs the folder, and you deploy it into any workspace you run. Copies marked Auto-update take each new version; the rest show Update available.

What the starter gives you:

| | |
| --- | --- |
| [The template spec](starter/docs/template-spec.md) | The `goosy.template/1` format in plain terms: the manifest, every kind, bundles, what never travels |
| [Seven agent skills](starter/.claude/skills/) | `build-a-template` to start, then app, site, automation, connector and bundle, and `check-a-template` |
| [The checker](starter/scripts/check-templates.mjs) | One file, no install, Node 20 or newer. It catches what Import would refuse, before you push |
| [A worked example](starter/example-workspace/) | A template workspace bundling an automation and its connector, to copy the layout from |

Nothing in your repository becomes public unless you submit it.

### Submit one to the public shelf

1. **From Goosy Bear.** Open the template and choose **Share**, or, for a whole template workspace, **Submit to Goosy Bear** in the Templates tab. Our app opens a pull request here for you; you never touch Git. Sharing again updates the pull request you already have open.
2. **Or by hand.** Fork this repository, add your folder under its kind (`sites/<name>/`, `automations/<name>/`), run `node starter/scripts/check-templates.mjs sites/<name>` until it prints `all pass.`, and open a pull request.

A pull request is a proposal, never a publish. We read it, ask if something is unclear, and list it when it is good. What we look for is in [CONTRIBUTING](CONTRIBUTING.md).

## Inside a template

```
automations/thank-5-star-reviews/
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

A template names a connection; it never carries one. No keys, tokens, ids or customer data ever live here, and the checker refuses a folder that holds them.

## New to Goosy Bear?

- **[Get your Golden Egg](https://goosybear.ai/trial)**, a free growth plan for your brand, hatched in about two minutes. No card, nothing to install.
- **[Get Goosy on your side](https://goosybear.ai/sign-up)** at goosybear.ai.
- **[Read the docs](https://docs.goosybear.ai)**, starting with [Automations](https://docs.goosybear.ai/work/automations).
- **[Watch Goosy work](https://www.youtube.com/@quackyoureit)** on YouTube, and follow along on [Instagram](https://www.instagram.com/quackyoureit/), [LinkedIn](https://www.linkedin.com/company/143542990), [Facebook](https://www.facebook.com/profile.php?id=61593655926298) and [X](https://x.com/Quackyoureit).

## Licence

[MIT](LICENSE). Submitting a template licenses it to this library under the same terms. Your private repository stays yours.

<br>

<p align="center">
  <a href="https://goosybear.ai">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/quack-youre-it-reverse.png">
      <img alt="Quack. You're it." src=".github/assets/quack-youre-it.png" width="140">
    </picture>
  </a>
</p>
