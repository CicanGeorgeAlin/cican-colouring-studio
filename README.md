# CICAN Colouring Studio

**Photography → line art → print preparation → colouring-book publishing.**

Founder: CICAN GEORGE ALIN  
Website: https://cicangeorgealin.github.io/cican-colouring-studio/

## Version 1

The first browser-based studio includes:

- A public-facing product homepage with a guided creation-to-publishing workflow.
- Founder line-art portrait and founder credit, with public-display permission confirmed.
- Interim privacy notice and terms of use linked from the site footer.
- A Buy Me a Coffee support link.
- A curated publisher directory covering KDP, Lulu, IngramSpark, Bookvault, Mixam Ireland and Blurb, with official guidance links.

- Multiple photograph uploads and a local project batch.
- Advisory photo diagnostics for likely blur, extreme exposure and estimated source resolution at the selected print settings; diagnostics and previews recalculate when print settings change, and changed artwork must be approved again.
- Reduced-resolution working copies for edge analysis to limit memory use, while retaining the original photo locally unchanged.
- Conservative browser canvas guardrails: output is limited to 12 million pixels and 16,384 pixels per side; custom trim calculations are bounded to 1–20 inches. These are safety limits, not device-memory guarantees.
- Cancellable batch conversion with per-image error recovery; completed images remain available and unfinished images can be retried.
- Browser-side black-and-white line-art conversion using a shared Sobel/non-maximum-suppression engine in `assets/line-art-engine.js`. Compact direction storage reduces working memory. Output quality is image-dependent and requires visual review.
- Synthetic regression tests for blank images, vertical/horizontal/diagonal step edges, deterministic output, white borders and invalid dimensions. Run with `node tests/line-art-regression.js` (Node.js required).
- Original-versus-line-art comparison slider.
- Local IndexedDB photo storage, organised by project and restored after refresh on the same browser/device. Project-specific book settings (publisher, trim, bleed, DPI, fit, conversion method, title, author, opening pages and cover-concept inputs) are saved in that browser's local storage. Per-image approval and gallery order are also restored; approvals are retained only when the artwork successfully regenerates under the restored settings. This is browser-local recovery, not cloud sync or a cross-device backup.
- Explicit artwork approval before book assembly.
- PNG export with embedded DPI metadata matching the selected export resolution.
- Trim-size and DPI calculations for common book formats.
- PNG export at the selected pixel dimensions.
- A non-bleed interior PDF builder with a blank reverse page after each illustration.
- A front/spine/back cover concept proof.
- No photograph upload to a server; processing runs in the browser.

## Visual direction

The approved next design stage is a complete black-and-white colouring-book aesthetic: white or warm-white paper backgrounds, black ink typography and outlines, original hand-drawn illustrations, and simple outlined controls. This redesign is planned after the current reliability and implementation-validation work; the current live interface has not yet been fully redesigned.

## Product roadmap and commercial model

The premium quality strategy and competitor benchmark are documented in [`docs/PRODUCT-QUALITY-STRATEGY.md`](docs/PRODUCT-QUALITY-STRATEGY.md). The direction is a hybrid studio: optional semantic AI illustration through a secure service, local faithful conversion, manual refinement and publisher-aware print checks. The current edge engines are not claimed to be market-leading.

CICAN Colouring Studio is being developed as a guided publishing platform, not only an image converter. Planned modules include project management, photo quality checks, improved line-art processing, book layout and preview, publisher-specific export profiles, print preflight, publishing education, and marketing tools.

The initial product is intended to be free to use. Optional support is available through Buy Me a Coffee. Paid subscriptions, cloud storage, accounts, payment processing and premium features are future possibilities only; they are not currently implemented or promised.

## Privacy, rights and legal readiness

- The current app is designed to process photographs locally in the browser; it does not upload photo files to a CICAN server.
- Original images, project notes and project names may persist in browser IndexedDB/localStorage on the same device until removed or browser site data is cleared.
- PDF export loads jsPDF from cdnjs; publisher and support links open third-party services.
- `privacy.html` and `terms.html` are interim prototype notices, not legal certification. A dedicated public privacy contact email and complete controller contact details must be added, and the notices reviewed for applicable Irish/EU law before commercial launch.
- Users are responsible for rights and permissions for photographs, identifiable people, text and other content they publish.

## Important print-production limits

This is an initial production prototype, not a certified KDP or Lulu preflight engine.

- Interior PDF export currently supports **non-bleed** pages.
- The cover designer creates a **concept proof**, not a final printer-approved wrap template.
- Before publishing, download the current cover template from the selected printer using the final page count, paper, ink and binding settings. Use its exact spine width and dimensions.
- Verify margins, gutter, bleed, PDF page boxes, image resolution and all current submission rules in the publisher's previewer.
- The first line-art converter uses local image edge processing. It is not a cloud AI illustration service.

## Visual direction

The current studio interface uses a warm-white paper background, black ink typography and outlined controls/cards. The visual system is designed to feel like a clean colouring-book page and adapts to mobile screens.

## Import and export recovery

Photograph imports are isolated per file: an unreadable or unprocessable image is reported while the remaining files continue. The file picker resets after an import batch so the same selection can be retried. Project-restore failures are surfaced in the studio status area. PDF export explains when its external PDF library cannot load. These recovery messages do not guarantee that every browser or file will be supported.

## Accessibility improvements

The studio includes a keyboard-visible skip link, explicit form-label associations, labelled section navigation, programmatic navigation state, and focus indicators. These are baseline improvements, not a complete accessibility audit; screen-reader and assistive-technology testing remains outstanding.

## Run locally

Open `index.html` in a modern browser. No build step is required. PDF export loads jsPDF from a CDN and therefore requires an internet connection for that feature.

## Automated quality checks

GitHub Actions runs the complete dependency-free Node.js test suite on pushes to `main`, pull requests targeting `main`, and manual workflow dispatch. The workflow runs:

1. `node tests/app-smoke.js`
2. `node tests/line-art-regression.js`
3. `node tests/line-art-clean-regression.js`
4. `node tests/book-layout-regression.js`
5. `node tests/print-preflight-regression.js`

Run the same commands locally from the repository root with Node.js 22 or later. A passing workflow verifies the checked-in structural and synthetic regression tests; it does not replace real-browser interaction, real-photo visual review, PDF inspection, mobile-device testing or publisher acceptance.

## Roadmap

1. Publisher-specific print profiles and validated PDF preflight.
2. Exact KDP and Lulu cover-template support.
3. Secure cloud project storage and account access.
4. Higher-quality AI-assisted line-art processing.
5. Book metadata, descriptions, keywords and marketing-pack generation.
6. Automated project catalogue and batch management.

**Studio principle:** original photographs remain separate and unchanged; every exported file must be checked against the selected publisher's current specifications before it is described as print-ready.


### Arrange colouring pages before export

In the Artwork gallery, use the up and down arrow controls on each photo card to move that illustration earlier or later in the book. The chosen order is saved locally in the same browser for that project and restored when the project is reopened. Book settings and each image's approval state are also saved per project. When restored, artwork is regenerated from the saved original under the saved settings; an approval is retained only if that regeneration succeeds. The interior PDF follows the visible gallery order, including only finished illustrations you have approved. This order is browser-local and is not synced to another device.


### Preview the interior before exporting

Open Book builder and select **Preview book** to inspect the generated interior one page at a time. Previous/Next navigation follows the same sequence as the PDF: title page, copyright page, any additional blank opening pages, each approved finished illustration in gallery order, and a blank reverse page after each illustration. The preview reports the expected PDF page count. It is an on-screen review aid, not a print proof; download and inspect the actual PDF before submission. The four-opening-page option currently adds two blank pages after title and copyright.


The interior preview also includes an **All pages at a glance** thumbnail overview. Each thumbnail identifies its page number and type; select one to jump directly to that page. The current page is indicated in the thumbnail list. This overview is generated in the browser from the current approved artwork and opening-page settings.


### Print-readiness preflight

Before building an interior PDF, use **Check print readiness** to review basic studio checks: approved artwork availability and dimensions, browser-processing limits, non-bleed PDF support, custom trim bounds, low estimated source detail, crop settings, missing approvals, and title/author fields. Blocking issues prevent PDF export; warnings ask the creator to inspect or correct the project. This is a local, rule-based assistant—not a publisher-specific certification or guarantee of acceptance. Always check the selected printer's current template and requirements.


### Automated print-preflight regression tests

The rule-based preflight checks live in `assets/print-preflight.js`, separate from the page interface so they can be tested independently. Run `node tests/print-preflight-regression.js` to exercise valid projects, missing approvals, unsupported bleed, stale artwork dimensions, low source resolution, crop warnings, unapproved pages, custom trim bounds, unsafe raster dimensions and missing dimension data. These are unit-level rule tests; they do not generate or inspect a PDF and do not replace browser or publisher testing.


### Shared book layout and page geometry

The interior preview and PDF export use the same planner in `assets/book-layout.js` for opening pages, approved illustrations in gallery order, and blank reverse pages. The planner also calculates centred contain-fit image placement inside a quarter-inch margin and provides the PDF page renderer used by the app. Run `node tests/book-layout-regression.js` for deterministic page-sequence, geometry and mocked PDF-call tests. The mock verifies page creation, text, image order and blank reverse pages, but it does not create or inspect a real PDF file or certify printer acceptance.


### Experimental clean illustration engine

The optional **Clean illustration · experimental** method is a separate browser-side pipeline in `assets/line-art-clean.js`. It applies a small edge-preserving bilateral smoothing pass with precomputed range weights, non-maximum-suppressed gradients, adaptive percentile thresholds, contour hysteresis and small-component cleanup with a reused work queue, then produces pure black-and-white pixels. It is not semantic/AI illustration: it cannot understand objects, reconstruct obscured detail or guarantee closed colouring regions. It uses a lower 1.5-million-pixel working-copy cap to limit mobile processing cost. The existing classic method remains available and unchanged. Compare both methods on the same photographs and inspect at actual print size before approving; the new method is experimental and has not yet been validated on a real device or printed proof.

Run `node tests/line-art-clean-regression.js` for the experimental engine's synthetic regression cases.


### Prepare original photographs for ChatGPT illustration

The Artwork section now includes a **Prepare a photograph for ChatGPT** handoff panel. Upload and retain the original in the browser-local project, select the publisher/trim/bleed/fit/DPI settings, choose the original photograph and download a separate page-sized PNG reference. The export uses the selected page pixel dimensions and embeds the selected DPI metadata; the saved original file is not changed. The panel estimates effective source DPI so users can see when the source photo is being enlarged. It applies the existing Fit/Fill choice to the prepared reference; Fill may crop edges, while Fit preserves the entire photograph with white space where needed. A 24-megapixel guard prevents very large browser canvas allocations.

The panel also provides reusable CICAN instructions that can be copied into ChatGPT with the prepared reference attached. This is a manual handoff: the static GitHub Pages site does not send photographs to ChatGPT, does not call an image-generation API, and does not receive generated artwork automatically. After ChatGPT generates the line art, use **Import finished illustration** to add it to the same project. Imported ChatGPT artwork is tagged separately in browser storage, fitted to the selected page without being passed through the local edge filter, and restored as finished artwork when the project is reopened. It still requires review and explicit approval before book production. ChatGPT output dimensions may differ from the selected trim size and must be checked again after import. Changing print settings refits the imported artwork rather than regenerating its line art.


### Complete book package export

In **Book builder**, select **Export complete book package (.zip)** after approving the illustrations you want to publish. The export runs the existing print preflight, creates the same multi-page non-bleed interior PDF as the normal PDF export, and places it in a ZIP with `Book-Details.txt` and `PUBLISHING-CHECKLIST.txt`. If a cover concept has been generated in Cover Designer during the current session, the ZIP also includes `Cover-Concept-NOT-PRINT-READY.png`, clearly labelled as a concept and not a printer-ready cover. The package is a convenient project archive: extract it and upload the interior and final cover as separate files wherever the publisher requires. Do not upload the ZIP as the manuscript unless the publisher explicitly accepts ZIP packages. The final cover still requires the exact template from the selected printer. The current interior export supports non-bleed pages only. The ZIP is generated in the browser; jsPDF and JSZip are loaded from public CDNs when needed.
