# CICAN Colouring Studio

**Photography → line art → print preparation → colouring-book publishing.**

Founder: CICAN GEORGE ALIN  
Website: https://cicangeorgealin.github.io/cican-colouring-studio/

## Version 1

The first browser-based studio includes:

- Multiple photograph uploads and a local project batch.
- Automatic browser-side edge-based black-and-white line-art conversion.\n- Original-versus-line-art comparison slider.\n- Local IndexedDB photo storage, organised by project and restored after refresh on the same browser/device.\n- Explicit artwork approval before book assembly.\n- PNG export with embedded DPI metadata matching the selected export resolution.
- Trim-size and DPI calculations for common book formats.
- PNG export at the selected pixel dimensions.
- A non-bleed interior PDF builder with a blank reverse page after each illustration.
- A front/spine/back cover concept proof.
- No photograph upload to a server; processing runs in the browser.

## Important print-production limits

This is an initial production prototype, not a certified KDP or Lulu preflight engine.

- Interior PDF export currently supports **non-bleed** pages.
- The cover designer creates a **concept proof**, not a final printer-approved wrap template.
- Before publishing, download the current cover template from the selected printer using the final page count, paper, ink and binding settings. Use its exact spine width and dimensions.
- Verify margins, gutter, bleed, PDF page boxes, image resolution and all current submission rules in the publisher's previewer.
- The first line-art converter uses local image edge processing. It is not a cloud AI illustration service.

## Run locally

Open `index.html` in a modern browser. No build step is required. PDF export loads jsPDF from a CDN and therefore requires an internet connection for that feature.

## Roadmap

1. Publisher-specific print profiles and validated PDF preflight.
2. Exact KDP and Lulu cover-template support.
3. Secure cloud project storage and account access.
4. Higher-quality AI-assisted line-art processing.
5. Book metadata, descriptions, keywords and marketing-pack generation.
6. Automated project catalogue and batch management.

**Studio principle:** original photographs remain separate and unchanged; every exported file must be checked against the selected publisher's current specifications before it is described as print-ready.
