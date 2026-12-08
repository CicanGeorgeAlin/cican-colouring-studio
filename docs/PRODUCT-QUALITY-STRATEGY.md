# CICAN Colouring Studio — Competitive Quality Strategy

**Decision date:** 8 December 2026  
**Product ambition:** Build a premium photograph-to-colouring-book workflow. Do not claim market leadership until independent side-by-side testing supports it.

## Executive decision

The current Sobel and experimental bilateral edge pipelines are useful privacy-first fallback tools, but they are not a credible route to best-in-market photo illustration by themselves. They detect local contrast; they do not understand subjects, distinguish important contours from texture, reconstruct occluded detail, or intentionally design closed colouring regions.

CICAN should become a **hybrid, quality-controlled illustration and publishing studio**:

1. **AI Illustration** — optional semantic redraw for complex photographs, preserving the subject's recognisable identity and scene-defining details while simplifying distracting backgrounds.
2. **Faithful Line Art** — local, deterministic conversion for users who prefer no image upload and want a closer trace of the original.
3. **Manual Refinement** — user controls for line weight, detail density, background simplification, cleanup and local correction; always retain undo and original source.
4. **Print Quality Gate** — inspect at final physical size, validate effective source resolution, line weight, page geometry and PDF structure before export.
5. **Book Studio** — coherent visual style across pages, repeatable subject identity where needed, page ordering, covers and publisher-aware export.

The existing GitHub Pages application remains the public front end. AI generation must be optional and must use a secure server-side proxy or a vetted provider integration. Never place a paid API key in public JavaScript, GitHub source, or a public configuration file. Until a secure backend and privacy/retention terms are approved, the local engines remain available and no AI endpoint is faked.

## Competitor evidence reviewed

Research is based on publicly available product pages and official publishing documentation checked on 8 December 2026. Competitor marketing statements are attributed to the vendor and are not independent laboratory results.

### LineArt.ai

Its current product page markets one-photo-to-book generation, recurring subject consistency across generated scenes, realistic and cartoon styles, PNG and PDF delivery, commercial licensing, closed continuous outlines, marker-friendly line weight, simplified backgrounds and curated sample collections.

**Implication for CICAN:** A single-image converter is not enough. We need consistent multi-page quality, useful scene simplification and a clear permission/licensing explanation. Validate actual outputs independently before making claims about line closure or commercial use.

Source: https://lineart.ai/

### Penna

Its current product page describes mobile-first photo conversion, seven styles spanning simple cartoon to detailed line art and anime, A4/US Letter output, PDF books, cover options and 24 subject adventure scenes. It also describes a privacy approach where uploaded photos are deleted after processing and pages/books are saved in the device library.

**Implication for CICAN:** Offer audience-aware styles and a complete book workflow, but differentiate through fine control, local-first processing for faithful conversion, transparent quality diagnostics and print-production checks. Do not imitate its adventure scenes as a substitute for the user's original setting.

Source: https://getpenna.com/

### Adobe Firefly

Adobe's official feature page supports photo upload and prompt-guided coloring-page generation, with user direction over outline weight, detail level and border style. Adobe positions the result as clean printable line art with no shading.

**Implication for CICAN:** A premium workflow needs prompt/style direction and a way to tune the result, not a single fixed filter. A robust result should be compared against the original photo and remain editable/revisable.

Source: https://www.adobe.com/products/firefly/features/ai-drawing-generator/image-to-coloring-page.html

### Print-production requirements

Amazon KDP's current paperback guidance says images should be at least 300 DPI, recommends no more than 600 DPI for practical file handling, requires single-page files, and specifies a minimum 0.75-point line weight for line elements. Its margins vary by page count; no-bleed and bleed page dimensions differ. Its image guidance also warns that changing a DPI metadata label does not restore missing image detail.

**Implication for CICAN:** A 300-DPI export target alone is not proof of print quality. Report the effective source detail at final physical size, distinguish resampling from genuine source resolution, inspect line weight after rasterization and validate the final PDF against the chosen printer's current template.

Sources:
- https://kdp.amazon.com/en_US/help/topic/G201857950
- https://kdp.amazon.com/en_US/help/topic/G202058670

## CICAN's quality standard

Every generated page must be judged at the final printed size, not only as a phone preview.

### Visual acceptance criteria

- The main subject remains recognisable and faithful to the source photograph.
- Face, hands, fur, hair, clothing, architecture and scene-defining objects retain useful details without turning into noise.
- Major contours are clear and deliberate; no broken, doubled, dirty or random edge fragments.
- Colouring regions are spacious enough for the declared audience and style.
- Background complexity is intentionally simplified rather than uniformly edge-detected.
- The page is genuinely white with crisp black line art; avoid grey photographic haze and uncontrolled hatching.
- Small details remain printable and do not collapse into black patches at actual trim size.
- Different pages in one book have a consistent style and, when requested, recognisable recurring subjects.
- User can compare versions, adjust, undo, and approve each final page.

### Product acceptance criteria

- Original photo is preserved separately and never overwritten.
- AI use is explicitly disclosed; the local mode is clearly identified as local processing.
- No secret API key is shipped to the browser.
- User knows whether an image is sent to a third party before using AI mode.
- Export checks actual pixel dimensions, effective source resolution, line width, margins, page count, embedded images and PDF integrity.
- Publisher-specific settings are based on current documented templates, not generic assumptions.
- No "print-ready", "commercially licensed" or "best on market" claim without supporting validation.

## Benchmark protocol

Build a fixed evaluation set of at least 20 varied, rights-cleared photographs:
- portrait with glasses, hair and facial hair;
- full-body person and hands;
- pet with textured fur;
- architecture with repeated windows and ornament;
- landscape with sky, trees and water;
- busy scene with smoke, wires, fences or foliage;
- low-light and backlit photographs;
- close-up object and fine mechanical detail.

For each image, compare:
1. Original CICAN Classic.
2. CICAN Clean experimental.
3. At least two current competitor outputs from tools the team can lawfully access.
4. CICAN AI-assisted prototype once a secure provider is integrated.

Use identical source images and intended audience/print size where tools permit. Record whether each result preserves identity and important scene details, removes noise, creates colourable spaces, prints clearly, and remains consistent with other pages.

Score each category from 1–5:
- subject fidelity: 25%;
- clean printable contours: 20%;
- colourable regions / audience suitability: 20%;
- useful detail without noise: 15%;
- print-scale quality: 15%;
- consistency across a book: 5%.

Have at least three people review anonymised pages without being told which tool produced them. Record the median score and reviewer disagreements. Do not rank tools based on one favourite example.

## Engineering roadmap

### Stage 1 — Quality benchmark foundation
- Freeze the current local engines and preserve Classic as fallback.
- Create a benchmark photo set with explicit usage rights and source metadata.
- Add an in-app side-by-side comparison and per-image quality notes.
- Add image-level metrics as advisory only; do not pretend metrics replace human review.
- Create print-scale proofs at A4 and US Letter.

### Stage 2 — Hybrid illustration architecture
- Define a provider-neutral generation interface and an AI mode adapter.
- Require explicit opt-in and explain third-party image processing before upload.
- Route requests through a secure backend; keep credentials server-side.
- Store only what is needed; document retention, deletion and provider terms.
- Require generated image dimensions and metadata checks before importing into the book workflow.
- Preserve the original and every revision; never silently overwrite user-approved art.

### Stage 3 — Refinement studio
- Add audience profiles: Bold & Easy, Classic, Detailed Adult and Faithful Detail.
- Add controls for outline strength, detail density, background simplification and white-space preservation.
- Add local correction tools: erase specks, close gaps, remove unwanted objects/lines, restore details, undo/redo.
- Add a print-size preview that shows actual line thickness and smallest details.

### Stage 4 — Publisher-aware production
- Add current KDP/Lulu/other printer profiles from official specifications.
- Add gutter and bleed calculation based on page count and selected printer.
- Validate PDF page size, orientation, page count, image placement, file size and image embedding.
- Keep cover generation tied to the exact printer template and final page count.
- Test actual generated PDFs in independent PDF inspection tools and publisher previewers.

### Stage 5 — Competitive validation
- Run the benchmark protocol on the same images across CICAN and competitors.
- Fix the lowest-scoring categories first.
- Only publish comparative performance claims when the test set, versions, date and method are disclosed.
- Seek external reviewers and printed proof feedback before announcing a market-leading result.

## Current limitations

- CICAN currently has local edge-processing methods, not semantic AI illustration.
- Synthetic unit tests establish algorithm behaviour on test patterns; they do not establish aesthetic quality on real photographs.
- There is no completed Pixel 6 performance test, blind competitor study, printed proof or publisher acceptance test.
- The existing cover tool is a concept proof, not a final printer template.
- A secure AI service and its operating costs, privacy terms and licensing implications have not yet been selected.

## Immediate next decision

Do not add another cosmetic filter or promote the current experimental mode. First establish the benchmark set and the secure hybrid architecture. The next implementation should be the benchmark/quality-review workflow; the AI provider should be selected only after privacy, output rights, quality and cost are compared.
