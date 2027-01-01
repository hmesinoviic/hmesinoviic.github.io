# Portfolio V2 — local preview
This is a separate working copy of the public repository at commit 95b5dc896f5714d5f934297a44ca60b9c38b6904. Nothing has been pushed or deployed.

## Windows / PowerShell
1. Extract this ZIP into a new folder, not your existing portfolio.
2. Open a terminal inside the folder containing package.json.
3. Run:
   ```powershell
   npm.cmd ci
   npm.cmd run preview
   ```
4. Open http://localhost:3000. On a phone connected to the same Wi-Fi, open http://YOUR-PC-IP:3000 (allow local access through Windows Firewall if needed).

The preview command turns off MetricFlow tracking, Next telemetry and indexing. The standalone HTML is a separate offline preview with the same component design and embedded screenshots; it uses hash navigation for the résumé. External links still open external websites.

## Production (only when approved)
Existing GitHub Pages workflow, metadata, canonical URLs, structured data, Google verification file and MetricFlow site ID remain. The sitemap includes the two actual indexable routes; anchor fragments are not separate pages. To deploy, review the changes and transfer the code to your existing checkout, then commit and push yourself. No production action is required to preview.

## Edit content
- components/profile.ts — personal information, projects, skills, experience, education.
- components/portfolio.tsx — layout, filter, gallery, theme and quick navigation.
- app/globals.css — design and responsive styling.
- app/resume/page.tsx — printable résumé.
- app/layout.tsx / app/page.tsx — metadata and JSON-LD.

## Notes
BalkanTools has a designed graphic rather than a screenshot, and no repository link because it wasn't verified. CrewChime is marked in development; GitHub activity links to your profile rather than inventing live metrics. Certifications were not added without confirmed details. The existing project details remain accessible as screenshot-gallery dialogs.
