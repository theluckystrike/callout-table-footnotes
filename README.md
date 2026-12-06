# Footnotes in Callouts and Tables

Footnotes in Callouts and Tables turns references in callouts and table cells into numbered links, and inline footnotes in paragraphs into small numbers. Hover to read a definition or click to go to it. Live Preview does not do this by itself.

## Quick start

Paste this example into a note.

```markdown
> [!note] Sales
> Sales went up in March.[^1]

| Region | Sales |
| --- | --- |
| North[^2] | 120 |

[^1]: From the March report.
[^2]: Without the online shop.
```

Open a note in Live Preview, and the links show. Rest the pointer on a link to read the definition. Click a link to go to the definition.

## Features

### Numbered links in callouts

Without the plugin, Live Preview shows a label such as `[^2]` in a callout as plain text next to the word.

<img src="https://raw.githubusercontent.com/theluckystrike/callout-table-footnotes/HEAD/docs/without-plugin.png" alt="Live Preview without the plugin: the references in a callout and in a table cell show as the plain text percent2, sites3 and log4" width="720">

Pro costs [$29 once](https://github.com/sponsors/theluckystrike/sponsorships?tier_id=690565&frequency=one-time&metadata_source=callout-table-footnotes) or [$9 a month](https://github.com/sponsors/theluckystrike/sponsorships?tier_id=690564&frequency=recurring&metadata_source=callout-table-footnotes) via GitHub Sponsors.

With the plugin, the same text shows a raised number that you can click, numbered by first use. Reading view can differ. A reference that has no definition keeps the id that you typed.

<img src="https://raw.githubusercontent.com/theluckystrike/callout-table-footnotes/HEAD/docs/callout.png" alt="Live Preview with the plugin: the references in the callout are raised, numbered links" width="720">

### Links in table cells

A reference in a table cell becomes a link too, also in the header row. A click on the link does not start editing the cell. A click on the cell text still does.

<img src="https://raw.githubusercontent.com/theluckystrike/callout-table-footnotes/HEAD/docs/table.png" alt="A table with raised, numbered footnote links in two columns" width="720">

### Inline footnotes

Write `^[text]` in a callout body or a table cell to keep the definition beside its reference. The plugin shows a numbered link. Inline and named footnotes use one number order for the note. Hover over the link to read the text. Click it, or press Enter, to move the cursor into that text.

<img src="https://raw.githubusercontent.com/theluckystrike/callout-table-footnotes/HEAD/docs/inline-footnotes.png" alt="Inline and named footnotes in a callout and table use one number order, with the inline text shown in a popup" width="720">

### Inline footnotes in paragraphs

Write `^[text]` in a paragraph, list item, task or blockquote. In Live Preview the plugin shows a small number in its place, in the same number order as the other footnotes of the note. Move the cursor onto the footnote to edit its text. Hover over the number to read the text, or click it to put the cursor at the start of the text. Footnotes in code, math and comments stay as typed. Turn on "Also number named references in paragraphs" to show `[^id]` as a number too.

<img src="https://raw.githubusercontent.com/theluckystrike/callout-table-footnotes/HEAD/docs/paragraph-footnotes.gif" alt="A note in Live Preview: inline footnotes in a paragraph, a list and a quote show as numbers, a hover shows the text, and a click opens the source text" width="720">

### Hover preview

Rest the pointer on a link to see the definition in a small popup, with its Markdown drawn.

<img src="https://raw.githubusercontent.com/theluckystrike/callout-table-footnotes/HEAD/docs/hover.png" alt="The definition of footnote 2 shown in a popup under the reference in the callout" width="720">

### Click to go to the definition

A click on a link moves the cursor to the definition and scrolls to it. The definition line lights up for a moment. The links also work with the keyboard: Tab to a link, then press Enter.

<img src="https://raw.githubusercontent.com/theluckystrike/callout-table-footnotes/HEAD/docs/footnote-jump.gif" alt="A note with a callout and a table: the pointer moves over a reference in a table cell, a click goes to its definition at the end of the note, and the definition line lights up" width="720">

### Insert next numbered footnote

Run the command "Insert next numbered footnote" inside a callout, a table cell, or body text. It picks the lowest unused footnote number, inserts the reference at your cursor, adds the matching definition stub at the bottom of the note in one undo step, and places the cursor there so you can type the note immediately.

### Footnote panel (Pro)

The command "Show the footnotes of this note" opens a searchable list of every footnote. Each row shows the reference count and where they are. A conversion of an inline footnote is one undo step.

<img src="https://raw.githubusercontent.com/theluckystrike/callout-table-footnotes/HEAD/docs/footnote-panel.png" alt="The footnote panel with four rows: two normal footnotes, one without a definition and one that is never used" width="720">

### Warnings for unused and missing footnotes (Pro)

The command "Check for unused and missing footnotes" shows one notice, for example `Footnotes: 1 without a definition ([^risk]); 1 never used ([^old]).` Away from a definition line, the command "Go from a footnote definition to its reference" goes back to the place where you last clicked a reference.

<img src="https://raw.githubusercontent.com/theluckystrike/callout-table-footnotes/HEAD/docs/warnings.png" alt="A callout and a table with one reference in red, and a notice that names the missing and the unused footnote" width="720">

## Install

1. Open "Settings → Community plugins" and turn off restricted mode.
2. Select "Browse", search for "Footnotes in Callouts and Tables", then select "Install" and "Enable".

To install by hand, copy `main.js`, `manifest.json` and `styles.css` from the latest release into `<vault>/.obsidian/plugins/callout-table-footnotes/`. Then enable the plugin. You need Obsidian 1.13.4 or later.

## Usage

There is nothing to set up. Open a note in Live Preview, and the links show.

1. Write the reference as `[^label]` and the definition as `[^label]: text` on its own line, anywhere in the note.
2. Rest the pointer on a link to read the definition.
3. Click a link to go to the definition.

A definition can span multiple lines when indented by two or more spaces. References in code, front matter, or after a backslash are ignored. Reading view already draws footnotes, so the plugin skips it. Mismatched callouts or tables stay unchanged.

## Settings

After a minor or major update, this plugin opens one What's new tab in the background. The tab and settings card suggest other NoteMods plugins and Zovo Chat and link to notemods.com for feedback ([privacy](https://notemods.com/privacy/)). The tab sends no data. Turn the tab off in Settings.

| Setting | What it does |
| --- | --- |
| Show numbers | Shows each reference as its number. Turn it off to show named labels. Inline footnotes keep numbers. |
| Inline footnotes in paragraphs | On by default. Shows each `^[text]` in a paragraph, list or blockquote as a number in Live Preview. |
| Also number named references in paragraphs | Off by default. Shows each `[^id]` in a paragraph as a number too. |
| Hover preview | Shows the definition in a popup. |
| Hover delay | Milliseconds to wait before the popup shows, from 0 to 2000. |

## Pro

The command "What Pro adds" shows each with a demo.

<img src="https://raw.githubusercontent.com/theluckystrike/callout-table-footnotes/HEAD/docs/what-pro.png" alt="The What Pro adds window with a Try it demo" width="720">

- A footnote panel lists each footnote of the note with its text and where it is used. Select a row to go to its definition.
- A command changes an inline footnote into a named footnote and puts the definition at the end of the note.
- A command moves the cursor from a footnote definition back to its first reference.

Additional Pro tools include these commands.

- A command names each reference without a definition and each definition that no reference uses.
- A reference without a definition shows in red with a dashed underline.
- A command copies a Markdown summary table of every footnote in the note, with reference counts and status.

Sponsor $29 once or $9 a month. When you have paid $29 in total, Pro stays on.

Follow these steps to sign in and enable Pro.

1. Sponsor via [GitHub Sponsors](https://github.com/sponsors/theluckystrike/sponsorships?tier_id=690565&frequency=one-time&metadata_source=callout-table-footnotes). A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply.
2. In Obsidian, open the settings of Footnotes in Callouts and Tables and select "Sign in with GitHub".
3. The plugin copies a code and opens github.com/login/device. Paste the code there and approve.

If you sponsor after you sign in, select Refresh.

## FAQ

### Does it change my notes?

No. The plugin reads the note text to find references and definitions. Only the Pro command "Convert inline footnote to named footnote" writes to the note.

### Does it work with named labels like `[^source]`?

Yes. Turn off "Show numbers" to show the label.

## NoteMods Pro

One sponsorship activates Pro in this plugin and across all 278+ NoteMods plugins. After 150 licenses sold, the founding tier is closed. Pick [$29 once for lifetime Pro](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) to pay once and own all 278+ NoteMods plugins forever before the next tier moves to $49 and then $79, or pick [$9/mo monthly](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring) (cancel anytime) for access to all 278+ plugins plus every new Bases and MCP release.

| Plan | Price | Included |
| --- | --- | --- |
| Free | $0 | Core features with no account required |
| NoteMods Pro lifetime | $29 once (next tier $49, then $79) | Pay once and own all 278+ NoteMods plugins forever |
| NoteMods Pro monthly | $9/mo (cancel anytime) | All 278+ NoteMods plugins plus every new Bases and MCP release |

Explore the [NoteMods starter vault](https://notemods.com/starter-vault/), browse [NoteMods tools](https://notemods.com/tools/), or use the [quick install guide](https://notemods.com/install-now/) to get set up in minutes.

## Payment, account and network

The core features are free. Pro features need a GitHub Sponsors sponsorship of theluckystrike: $9 a month or more, or $29 once. A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply. Your notes stay readable and editable with or without Pro.

[One payment turns on Pro in every NoteMods plugin](https://notemods.com/pro/).

GitHub handles the payment. Sponsor at https://notemods.com/pro/go?p=callout-table-footnotes&s=readme. You need no account for the free features. Pro needs the GitHub account that sponsors.

Until you select "Sign in with GitHub" in the settings, Footnotes in Callouts and Tables makes no network requests. Sign in uses the GitHub device flow. Footnotes in Callouts and Tables sends its public client ID and the scope `read:user` to `https://github.com/login/device/code` and shows you a code. While you enter the code at https://github.com/login/device, it asks `https://github.com/login/oauth/access_token` every few seconds to check the sign-in status. The scope permits profile reads only. GitHub needs this access to show the sponsorship tier. It grants no repository scope and no write access.

After sign in, Footnotes in Callouts and Tables sends one query to `https://api.github.com/graphql`. It checks if the signed-in account sponsors theluckystrike. It asks for the tier and the total payment to theluckystrike. The plugin reuses a successful check for 7 days. Failed checks can retry after 6 hours. Select Refresh to request an earlier check. It sends no note content, file names or other vault data, and it has no telemetry.

After a successful check, Pro can work offline for up to 14 days. Sign out or a negative sponsorship answer turns Pro off. The plugin stores the GitHub token through the secret storage API of Obsidian. It does not put the token in its saved settings or its local sponsorship data. The local storage of this device keeps your GitHub login, the tier and the time of the last check. Sign out clears the token. You can also revoke the access in your GitHub settings, under Applications.

## Support

Plugin page: [callout-table-footnotes](https://notemods.com/plugins/callout-table-footnotes/).

Report bugs and ask for features in the GitHub issues of this repository. Add your Obsidian version and a small sample note.

## Community

Questions, bugs or plugin ideas? Talk to me and other Obsidian users in [Zovo Chat](https://t.me/+k2MM-BIc7SQ5OWM0) on Telegram. It has a topic for these plugins. You can also open an issue here.

## 30-second workflow quickstart

1. Enable Footnotes in Callouts and Tables in Obsidian Community plugins and open any note with callouts or tables in Live Preview.
2. Add a footnote reference like `[^1]` inside a callout or table cell (or an inline `^[note text]` in a paragraph) with its matching `[^1]: definition` line below.
3. Hover over the numbered link to read the rendered definition popup, or click it to jump directly to the definition line.

## Free and Pro comparison

| Feature | Free | NoteMods Pro ($29 once or $9 monthly) |
| --- | --- | --- |
| Core plugin workflow | Included | Included |
| Saved presets and Pro options | Limited | Included across all 278+ NoteMods plugins |
| Activation method | None needed | Instant GitHub sign-in with no license keys |
| Obsidian Starter Vaults | [35 free Starter Vaults](https://notemods.com/starter-vault/) | [35 free Starter Vaults](https://notemods.com/starter-vault/) |

- [Get lifetime Pro ($29 once)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time)
- [Subscribe monthly ($9/mo, cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring)
- [Try 60 free Obsidian browser tools](https://notemods.com/tools/)
- [Download 35 Obsidian Starter Vaults](https://notemods.com/starter-vault/)

## Need a custom Obsidian plugin for work

If your team needs a workflow built for your vault, you can request custom work through [NoteMods Custom](https://notemods.com/custom/) on GitHub. Options cover a $199 tweak, a $999 custom sprint, and a $9,999 same-day dedicated build. For full access to existing plugins, [NoteMods Pro](https://notemods.com/pro/) runs $9/mo monthly or $29 lifetime.
