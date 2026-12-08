# CICAN Colouring Studio — Autopilot

## Mission

Build CICAN Colouring Studio into a polished, public-facing colouring-book creation and publishing platform. It should guide a creator from photographs and original artwork through book layout, print checks, publisher selection and publication.

## How the Continue cycle works

When the founder says **Continue**, resume from the first unfinished priority below.

For every cycle:

1. Inspect the current main branch and the latest deployment.
2. Select one coherent improvement with the highest user value.
3. Implement it directly in the repository.
4. Check JavaScript syntax, links, responsive layout assumptions and relevant workflows.
5. Never claim a feature is tested unless it has actually been tested.
6. Update this file with commits, test results, known limitations and the next task.
7. Stop and report what changed, what remains, and the next Continue task.

Do not redesign working features without a clear reason. Preserve the CICAN name and the product's black, white and lime-accent visual identity. Keep the first version usable without a paid account.

## Visual identity — approved direction

The founder's latest direction, confirmed 8 December 2026, supersedes the earlier dark-interface direction:

- The website itself should feel like a real colouring book: predominantly clean white / warm-white paper, black ink, crisp outlines and original line-art illustrations.
- Avoid lime as a dominant interface accent, gradients, glow effects, large filled dark panels and decorative colour. Keep colour out of the core visual language; the product should read as black ink on paper.
- Use black typography, fine black borders, hand-drawn dividers, sketched icons, outlined buttons and black-and-white illustrated section artwork.
- Use the same visual language throughout the public website and the working studio, not just in the hero illustration.
- Keep the interface welcoming and practical for everyone, not designed only around the founder's personal use. Prioritise legibility, accessibility, clear instructions, mobile usability and low-friction workflows.
- The founder portrait is an approved brand element. It has been committed as `assets/cican-founder-line-art.jpg` and integrated into the homepage; verify its live rendering after deployment.
- Keep original artwork and UI motifs; do not copy competitors' layouts, artwork, branding or marketing language.
- Redesign sequence: first finish reliability, functional implementation, privacy/legal readiness and real-device testing; then carry out a coherent site-wide black-and-white line-art redesign and usability refinement.
- Do not introduce subscriptions or payment collection until product-market fit, legal requirements, privacy, security and operating costs have been assessed.

## Product principles

- Mobile-first, accessible, fast and visually polished.
- Privacy-first: explain clearly where photographs are processed and stored.
- Original photographs must remain unchanged.
- Distinguish an artwork export from a publisher-certified print-ready file.
- Publisher specifications must be sourced from official documentation and dated/rechecked.
- Prefer real validation and helpful warnings over claims of guaranteed acceptance.
- Make the free core workflow useful before considering paid tiers.

## Competitor research

Research snapshot prepared 8 December 2026. Direct overlap exists; the broad idea of photo-to-colouring-page plus book export is not unique. See `COMPETITOR-RESEARCH.md` for the competitor matrix, source links and positioning conclusions.

Strategic response: do not claim to be the first or only photo-to-colouring-book product. Build a more comprehensive creator publishing workspace with special strengths in multi-photo projects, careful line-art control, architecture/places and business/heritage collections, cross-publisher education, transparent privacy, and honest print preflight. These are product opportunities, not yet proven competitive advantages.

## Progress

### Completed — Foundation cycle

- Added a public-facing product homepage describing the create → build → prepare → publish workflow.
- Added a visible Buy Me a Coffee support link.
- Added an initial publisher directory with official links for Amazon KDP, Lulu, IngramSpark, Bookvault, Mixam Ireland and Blurb.
- Added basic guidance for choosing print-on-demand/distribution versus batch printing.
- Documented that subscriptions, cloud storage, accounts and premium features are future possibilities, not current features.
- Fixed duplicate photo upload logic and escaped newlines in the JavaScript in the preceding cycle.

### Visual identity cycle — first pass completed

- Added an original SVG line-art illustration to the homepage showing a photo becoming a colouring page and then a book.
- Added a restrained hand-drawn visual treatment using fine white outlines, muted ink strokes and lime highlights.
- Kept the founder portrait out of the site until the founder supplies and approves a photo for public display.
- Added competitor research in `COMPETITOR-RESEARCH.md`; the core photo-to-colouring-book workflow already has direct competitors, so the strategy is to differentiate through publishing workflow and print education rather than claiming uniqueness.

### Founder portrait approval — 8 December 2026

- Founder supplied a portrait and explicitly authorised public display on the CICAN Colouring Studio website.
- Generated a high-contrast black-and-white engraved line-art treatment with the founder credit.
- **Repository integration remains outstanding:** the generated image has not yet been committed into `assets/`, and the homepage has not yet been updated to display it. The available GitHub write connection currently supports text/blob payloads but no direct handoff from the generated image attachment; do not claim integration until the binary asset is actually committed and the live page is verified.

### Photo diagnostics cycle — first pass implemented

- Code commit: `77e39063d4efaf6a5d9187bce858b7b84cf04c6c`; documentation commits: `efc058bbae35963e06185c408d61764bfa1b1e27` and `4bf93df38ffbb80a2d9cbbfe7cb04437cf8b6ac2`.
- Added advisory photo checks for likely blur, extreme dark/bright exposure and estimated source resolution against the selected DPI and trim settings.
- Added per-photo warnings and a collection-level quality summary.
- Kept originals unchanged in IndexedDB; line-art edge analysis now uses a reduced working copy capped at approximately 3.5 megapixels to reduce peak memory use.
- Added a browser output-size guard for very large output canvases and safe handling in preview and batch export.
- These are heuristic warnings, not professional image-quality certification. High-resolution exports may still be limited by device memory and browser canvas limits.

### Processing feedback cycle — first pass implemented

- Code commit: `f1c11f9c08dd6111540d4b0f81d426a40652cef1`.
- Added an accessible live status message and progress bar for multi-photo uploads and batch conversion.
- Conversion now yields to the browser between photographs so progress updates can paint instead of waiting until the entire batch finishes.
- Added per-file progress messaging and a completion reminder to review quality warnings and approve artwork deliberately.
- Code commit: `f1c11f9c08dd6111540d4b0f81d426a40652cef1`.

### Pages deployment reliability update

- Identified two competing deployment workflows: the repository custom `.github/workflows/pages.yml` and GitHub Pages built-in `pages build and deployment` workflow.
- The custom workflow repeatedly uploaded a `github-pages` artifact but then failed to find that artifact during its own deploy step, while the built-in workflow had succeeded on the preceding deployment.
- Removed the duplicate custom workflow in commit `04394304fce3e14eed6b5e549b679b8b184fbb68`, leaving GitHub Pages built-in deployment as the single deployment path. Verify the next built-in run before calling the issue resolved.

### Founder portrait integration — 8 December 2026

- Added the approved line-art artwork at `assets/cican-founder-line-art.jpg`.
- Added a responsive founder section to the homepage with descriptive alt text and founder credit.
- Public-display permission was explicitly confirmed by the founder.
- Commit: `5d8d934a4e5c9127c4371d2d10e9f1e0137afea7`.

### Compliance and release audit — 8 December 2026

- Added `privacy.html` and `terms.html`, and linked both from the homepage footer. These are interim prototype notices, not legal certification.
- The privacy notice accurately documents browser-local IndexedDB/localStorage use, no application photo upload to a CICAN server, the jsPDF CDN request, GitHub Pages hosting and third-party links.
- **Outstanding legal launch requirement:** obtain and publish a dedicated public privacy/contact email and complete controller contact details. Review the notices for GDPR and applicable Irish/EU consumer, copyright and accessibility requirements before commercial launch.
- Audited the homepage JavaScript after the batch-export fix; syntax parses successfully. Batch download now skips failed canvases and reports images blocked by output-size limits.
- Repository root contains the expected app and project documentation; the duplicate custom Pages workflow is absent. GitHub Pages built-in deployment remains the only intended deployment route.
- Founder portrait artwork was committed at `assets/cican-founder-line-art.jpg` and integrated into a responsive homepage founder section with alt text and the credit `Founder · CICAN GEORGE ALIN`. Public-display permission was explicitly confirmed. The integration is committed but still requires live visual verification after deployment.

### Validation status

- JavaScript syntax checked successfully with the browser script parsed through the JavaScript engine after the progress changes.
- Previous built-in deployment for the diagnostics milestone completed successfully: Actions run `48103906741` for commit `4789262ff86cbd72a4c3e85ae67accfe77d88013` succeeded.
- The progress-feedback commit and workflow cleanup require a new built-in deployment confirmation.
- No full mobile/desktop browser interaction test or representative real-photo quality benchmark has yet been completed.
- Publisher links are sourced from provider pages, but have not all been manually clicked through in a live browser.
- Founder portrait asset integration remains pending; generated art is not yet committed to the repository or verified on the live page.

## Priority queue (reordered for visual launch)

0. **Founder portrait integration:** add the approved generated portrait image to the repository, place it in a responsive founder section with the editable credit `Founder: CICAN GEORGE ALIN`, add alt text and verify public rendering. Then close the first visual identity milestone.
1. **Quality and reliability:** first-pass resolution, blur/exposure diagnostics, safer working-copy processing and visible batch progress are implemented. Next test representative high-resolution images on desktop/mobile, tune warnings and add cancellation/recovery for long batches.
2. **Artwork engine:** improve line-art controls and output quality; preserve fine architectural details and offer clean, bold and detailed presets.
3. **Project workspace:** persistent project library, page ordering, duplicate detection, autosave status, export/restore and clear local-storage controls.
4. **Book designer:** visual page thumbnails, drag-to-reorder, page preview, blank reverse-page rules, title/copyright/dedication/contents pages and page-count checks.
5. **Publisher profiles:** separate profiles for KDP, Lulu, IngramSpark, Bookvault, Mixam and Blurb; current trim, bleed, margins, file and cover requirements; official source links and last-checked dates.
6. **Print preflight:** PDF page-size inspection, page-count checks, image effective-DPI checks, bleed/safe-area warnings, font and colour-space checks where technically possible. Clearly report checks that cannot be verified in-browser.
7. **Cover production:** provider-specific cover calculators/templates, correct spine calculations and export formats; no generic cover proof presented as final.
8. **Learning centre:** step-by-step guides for planning, copyright/permissions, ISBNs, pricing, proof copies, print-on-demand, batch printing, distribution and marketing.
9. **Marketing studio:** book title, description, keywords, metadata, promotional images and launch checklist.
10. **Product readiness:** accessibility, privacy policy, terms, support, analytics with consent, performance, security and cross-device testing.
11. **Future business model:** evaluate optional paid features only after usage and demand are demonstrated. Any subscription system will require secure server-side accounts and payment integration; do not collect payment details in this static GitHub Pages app.

## Next action on Continue

The first pass of Priority 1 now includes diagnostics, safer working copies, visible progress feedback and safer batch downloads. Next verify the founder portrait on the deployed site, then validate with representative large images and improve cancellation/recovery. Interim privacy/terms pages are published; dedicated public privacy contact details and legal review remain required before commercial launch.


### Design direction confirmed — 8 December 2026

- Founder reviewed the live-site screenshot and clarified that the current dark interface with lime accents is not the desired final visual identity.
- Approved target: a black-and-white colouring-book aesthetic across the entire website and studio, like black ink on clean paper, with original line-art artwork and outlined UI.
- This is a public product for everyone, not a founder-only personal tool. Accessibility, ease of use, legibility and mobile usability are core requirements.
- Sequence: complete reliability and implementation optimisation first; then undertake a coordinated site-wide visual redesign and user-experience improvement.
