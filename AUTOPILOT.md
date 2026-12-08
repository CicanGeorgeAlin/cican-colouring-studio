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

Do not redesign working features without a clear reason. Preserve the CICAN name and the product's black, white and lime-accent visual identity. Keep the first version usable without a paid account. Do not introduce subscriptions or payment collection until the product, legal requirements, privacy, security and operating costs have been assessed.

## Product principles

- Mobile-first, accessible, fast and visually polished.
- Privacy-first: explain clearly where photographs are processed and stored.
- Original photographs must remain unchanged.
- Distinguish an artwork export from a publisher-certified print-ready file.
- Publisher specifications must be sourced from official documentation and dated/rechecked.
- Prefer real validation and helpful warnings over claims of guaranteed acceptance.
- Make the free core workflow useful before considering paid tiers.

## Progress

### Completed — Foundation cycle

- Added a public-facing product homepage describing the create → build → prepare → publish workflow.
- Added a visible Buy Me a Coffee support link.
- Added an initial publisher directory with official links for Amazon KDP, Lulu, IngramSpark, Bookvault, Mixam Ireland and Blurb.
- Added basic guidance for choosing print-on-demand/distribution versus batch printing.
- Documented that subscriptions, cloud storage, accounts and premium features are future possibilities, not current features.
- Fixed duplicate photo upload logic and escaped newlines in the JavaScript in the preceding cycle.

### Validation status

- JavaScript syntax checked successfully after the homepage and directory changes.
- Publisher links are sourced from provider pages, but have not all been manually clicked through in a live browser.
- GitHub Pages deployment for the latest commits is pending/waiting at the time of this update.
- A full mobile/desktop browser interaction test has not yet been completed.
- The live site has not yet been confirmed against the latest commit.

## Priority queue

1. **Quality and reliability:** add photo quality diagnostics (resolution, blur/exposure warnings), safe image downscaling/tiling and progress feedback to avoid browser freezes.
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

Start Priority 1: implement photo quality diagnostics and safer high-resolution processing. First inspect the existing image pipeline and add measurable checks before changing its algorithm.
