# Studio Desk Lite

**A calm, local-first social media planning workspace for freelancers and small creative teams.**

Studio Desk Lite is an independent open-source project inspired by the day-to-day workflows of a working social media manager. It brings content planning, brand organisation, review feedback and manually recorded performance data into a single free workspace. It is separate from any private Studio Desk client dashboard.

## What you can do

- Manage multiple brands, including archive and restore.
- Plan content in a weekly calendar or list; filter by brand, format and workflow status.
- Write structured briefs for Reels, Carousels, Statics and Stories, with reusable draft starters.
- Record approval requests, feedback, revisions, approval and publication. Copy drafts to send to clients.
- Log measured reach, impressions, engagements and net follower changes and see combined totals.
- Export content CSV and JSON backups; restore backups locally.
- Explore optional fictional sample data without including real clients.

## Get started

Open the self-contained `studio-desk-lite.html` in a modern desktop browser. No build, account or API key is required. If the browser restricts local file storage, serve the folder locally instead:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. The modular development entry point is `index.html`.

### Development

Node.js 20+ is recommended. No third-party packages are needed.

```sh
npm test
npm run build
```

After editing the modular source, rebuild the standalone HTML. To use GitHub Pages, select the repository root as the publishing source.

## Data and privacy

The workspace is stored in the browser's local storage. It is not encrypted or synced, and anyone with access to that browser profile may be able to access it. Export backups regularly. Imports replace the current workspace after confirmation. Use fictional data in screenshots, bug reports and contributions. The demo is explicitly fictional.

This version has **no server, account authentication, remote client approval links, AI generation, Canva or social platform integrations**. Approval tracking is manual. Analytics are manually entered, not fetched from social platforms. The engagement rate is engagements divided by entered reach; total reach across days or platforms may count the same people more than once. Enter non-overlapping periods.

## Project status

Version 0.1.0 is an early prototype. It does not claim existing external adoption, dependents or downloads. Feedback is welcome from freelancers, agency teams, designers and developers.

## Roadmap

- User testing and accessibility improvements
- Richer calendar controls and recurring content
- More reusable brief templates and reporting options
- Optional self-hosted multi-user backend (with isolated permissions)
- Opt-in social platform integrations, where their APIs permit them

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Please open an issue describing the real workflow problem before proposing major features.

## Licence

MIT — see [LICENSE](LICENSE).
