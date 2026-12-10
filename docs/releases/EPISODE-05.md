# Episode 5 companion publication — 10 December 2026

The owner supplied and stated that they had checked the finished Episode 5 kit, then explicitly selected “Видео во всех каналах и A Quiet Galaxy на dobrov.org”. This release publishes that exact English perspective and its PDF/Word downloads. It does not run the frozen manuscript-generation/submission pipeline or create a human scientific-review record.

Public page: `/en/analysis/a-quiet-galaxy`. The English Analysis page links to it; the sitemap includes only this real English edition. No translations or DOI are invented. The video has its separate publication authorization.

The page preserves the approved article body, two explanatory figures and seven rendered equations. The only body transformation changes local image paths to versioned public asset paths. Navigation, metadata and an AI-assistance disclosure are added around the article. It retains the hypothesis framing, illustrative ten-civilization scenario, counterarguments, and absence of external peer review or new observational data.

`apps/web/content/quiet-galaxy/release.json` binds the authorization to the source HTML, rendered body and all 12 downloadable/image assets. `scripts/prepare-quiet-galaxy.mjs` accepts an explicit local directory, rejects active HTML and unexpected resource paths, and performs no network ingestion. Article content is committed static data; there is no request-supplied HTML or runtime publication endpoint.

Acceptance: typecheck, unit tests, demo and production build; HTTP inspection of the article, all referenced images/downloads, canonical metadata and Analysis link. Actual deployment and external-channel receipts remain separate from these local checks. No database, Auth/RLS, secrets, role or budget configuration changes are required.
