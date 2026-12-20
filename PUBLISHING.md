# WayLedger on GitHub Pages

The site is static and lives in `docs/`: the homepage at `docs/index.html` and the
privacy policy at `docs/privacy/index.html`. Run `npm run verify` with Node 22.
There are no install or build steps. Before publishing, open both pages with
`?lang=en` and `?lang=zh`, switch themes, and check the support and privacy links.

## One-time setup for the account owner

In [Pages settings](https://github.com/papilisle/wayledger/settings/pages), select
**Deploy from a branch** and save **main** and **/docs**. Leave **Custom domain**
empty: the account site `papilisle/papilisle.github.io` already uses
`papilisle.com`, so this site appears at <https://papilisle.com/wayledger/>. The
repository must stay public for Pages on a free plan and for the public issues link.

## Updates

Push verified edits to `main`, then check the Pages deployment and the public URL.

Keep the privacy policy in step with the app. Review it whenever the app adds a
permission, a network request, a new kind of stored data, an SDK or an in-app
purchase, and update the date in both languages. The policy URL,
`https://papilisle.com/wayledger/privacy/`, is used in App Store Connect. Add
`?lang=zh` or `?lang=en` to pick a language; otherwise the browser language decides.

The screenshots in `docs/assets/screens/` are 880 × 1912 WebP, one per language,
taken from the app with sample data. The pages use the `papilisle.theme`
preference shared with the studio homepage.

The design is WayLedger's own (cream paper, ink outlines, the dashed route and
amber dot of the app icon). Do not restyle it from another app's site.
