# Education and public positioning — 29 November 2026

Owner direction: Dobrov Academy covers **science and technology**, makes practical use of AI a visible promise, and will add mini-courses alongside its news and digests.

## This slice

- Date-only news captions; no estimated reading minutes on cards or article headers. Existing publication/update/source dates remain distinct.
- ES/EN/RU/zh-Hans home, listing/digest headings, footer, About copy and metadata reflect science and technology. Scientific caveats, vendor attribution and evidence requirements remain.
- Compact news cards put small decorative topic illustrations to the right of the text, including mobile. Article figures, tables, evidence and related video are not resized by the card rules.
- A localized Learn navigation link opens the home Education section. Practical AI coverage links to the existing AI topic only when published content exists there.
- Education visibly says **in preparation**: no live courses, enrollment, payments, certificates, subscriptions or invented launch dates. Published article revisions and scientific/editorial decisions are unchanged.

## First mini-course proposal: AI for a useful everyday task

Audience: curious adults who use a chatbot but want a repeatable way to solve a real task. Outcome: a reusable workflow with a concrete result and a way to check it. Avoid fixed productivity promises or dependence on a paid model.

Suggested format: 4–5 short text-first lessons, one worked example per lesson, one practical exercise and a final reusable checklist. Estimated total effort is a planning target of 30–45 minutes, to be measured with the pilot.

1. Turn a vague request into a clear task: context, constraints and success criteria.
2. Build a draft with AI: plan, examples and an iterative workflow.
3. Check the result: sources, calculations, missing assumptions and uncertainty.
4. Make the workflow reusable: a template, a small repeatable exercise and a before/after comparison.
5. Optional extension: work with several documents safely, without uploading unnecessary private data.

Other proposed directions: reading a research paper (question, method, result and limits); understanding an emerging technology (what it does, what it needs and where its limits are). These are editorial proposals, not released lessons.

## Smallest next implementation slice

Select one audience/task, draft the lessons from checked sources, and have the owner try the exercises. Start with public text lessons and an exercise/checklist, reusing the site's language navigation, typography, source/date disclosure and private Knowledge Base for preparation. Define immutable course/lesson revisions and exact owner approval before enabling course publication; do not repurpose a news approval to imply approval of unseen lessons. Keep the familiar two-action editorial pattern and optional comment.

First pilot acceptance: a learner can complete one practical task, compare their output against explicit criteria, and distinguish sourced facts from illustrative examples. Record unclear steps and actual completion time. Publish only the reviewed language versions. Progress accounts, LMS integrations, payment, certificates and automated tutors are separate decisions.

## Verification and delivery

Run existing typecheck, unit tests, demo, production build and public SEO/language HTTP regressions. Inspect the compact cards and Education section at desktop/mobile widths using a local synthetic fixture, without production data changes. Record actual results in the PR. Deployment is separate from local implementation; no cloud migration is needed.

Verified locally on 29 November 2026:

- `npm run typecheck`, `npm test` (229 tests in 30 files), `npm run demo` and `npm run build`: PASS. Demo made zero paid calls and kept publication blocked.
- `npm run test:news:seo`: PASS. `npm run test:news:languages:web`: PASS (22 checks across four languages). Existing dates, canonical URLs, language navigation, private-page denial and unpublished-page behavior remain covered.
- Browser inspection: Spanish desktop home and Education anchor; Russian mobile cards; English mobile article; generic share image. Small right-hand thumbnails, date-only captions and preparation labels are visible. No horizontal overflow at the inspected desktop and mobile widths. This used local synthetic content, not live article revisions.
