#!/usr/bin/env node
'use strict';

// Dependency-free structural and JavaScript smoke checks for the static studio.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const preflight = fs.readFileSync(path.join(root, 'assets', 'print-preflight.js'), 'utf8');
let passed = 0;
function check(name, condition) {
  if (!condition) {
    console.error('FAIL ' + name);
    process.exitCode = 1;
    return;
  }
  passed += 1;
  console.log('PASS ' + name);
}

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
const duplicates = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
check('HTML contains a document title and main landmark', /<title>[^<]+<\/title>/i.test(html) && /<main\b/i.test(html));
check('HTML element IDs are unique', duplicates.length === 0);
const idSet = new Set(ids);
const labelTargets = [...html.matchAll(/<label\b[^>]*\bfor=["']([^"']+)["']/gi)].map(match => match[1]);
check('every explicit form label points to an existing ID', labelTargets.length > 0 && labelTargets.every(id => idSet.has(id)));

const scriptTags = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
const externalEngineIndex = scriptTags.findIndex(match => /src=["']\.\/assets\/line-art-engine\.js["']/.test(match[1]));
const inlineScripts = scriptTags.filter(match => !/\bsrc=/.test(match[1]) && match[2].trim());
check('shared line-art engine is loaded before inline application code', externalEngineIndex >= 0 && scriptTags.findIndex(match => !/\bsrc=/.test(match[1]) && match[2].trim()) > externalEngineIndex);
check("experimental clean line-art engine loads before app and exposes its selector", /src=["\']\.\/assets\/line-art-clean\.js["\']/.test(html) && html.indexOf("./assets/line-art-clean.js") < html.indexOf("<script>") && /id="method"/.test(html) && /CicanCleanLineArt\.processGrayscaleClean/.test(html));
let syntaxOK = inlineScripts.length > 0;
for (const script of inlineScripts) {
  try { new vm.Script(script[2], { filename: 'index.html inline script' }); }
  catch (error) { syntaxOK = false; console.error(error.stack); }
}
check('inline application JavaScript parses', syntaxOK);

const localRefs = [...html.matchAll(/(?:src|href)=["'](\.{1,2}\/[^"'?#]+)["']/gi)].map(match => match[1]);
const missingRefs = localRefs.filter(ref => !fs.existsSync(path.resolve(root, ref)));
check('all relative local asset/page references exist', missingRefs.length === 0);
const enginePath = path.join(root, 'assets', 'line-art-engine.js');
check('shared line-art engine exports the expected processing API', fs.existsSync(enginePath) && /CicanLineArt/.test(fs.readFileSync(enginePath, 'utf8')) && /processGrayscale/.test(fs.readFileSync(enginePath, 'utf8')));
check('import, recovery and PDF export paths remain present', /processingError/.test(html) && /jsPDF/.test(html) && /addFiles/.test(html));
check('approved paper-and-ink visual direction remains present', /color-scheme:\s*light/i.test(html) && /#[fF]{3}(?:fff)?\b/.test(html) && !/radial-gradient\([^)]*#0[0-9a-f]{5}/i.test(html));
check('artwork cards expose accessible earlier/later page controls', /Move earlier in book/.test(html) && /Move later in book/.test(html) && /aria-label","Move "/.test(html));
check('page order is saved per project and restored from local storage', html.includes('function saveProjectOrder()') && html.includes('cican-project-order:') && html.includes('projectRecords.sort'));
check('book settings are saved and restored independently for each named project', html.includes('function projectSettingsKey(name)') && html.includes('cican-project-settings:') && html.includes('function saveProjectSettings()') && html.includes('function restoreProjectSettings()') && html.includes('PROJECT_SETTING_IDS'));
check('project settings restore before saved artwork is regenerated', html.includes('restoreProjectSettings();') && html.includes('restoreProjectSettings();restoreProject()'));
check('artwork approval is stored with its IndexedDB original and restored after successful regeneration', html.includes('async function updateOriginalMetadata(id,patch)') && html.includes('updateOriginalMetadata(it.id,{approved:it.approved})') && html.includes('approved:!!record.approved') && html.includes('if(!it.done)it.approved=false'));
check('interior PDF preserves the visible artwork gallery order', html.includes('let ready=items.filter(x=>x.done&&x.approved)') && html.includes('PDF follows the order shown in your artwork gallery'));
check('book preview and PDF share the approved-artwork page sequence', html.includes('function buildBookPreview()') && html.includes('bookPreviewPages=CicanBookLayout.buildPages(ready,front)') && html.includes('pages=CicanBookLayout.buildPages(approved,+$("frontPages").value)'));
check('book preview defines its opening-page count before showing the summary', html.slice(html.indexOf('function buildBookPreview()'), html.indexOf('$("previewBook").onclick')).includes('let front=+$("frontPages").value;'));
check('book preview provides accessible previous and next page navigation', /id="bookPrev"/.test(html) && /id="bookNext"/.test(html) && /aria-live="polite"/.test(html));
check('four-page opening option accurately identifies its two blank pages', /4 · Title, copyright and 2 blank pages/.test(html));
check('book preview creates a thumbnail for every page with direct page navigation', html.includes('function renderBookThumbnails()') && html.includes('bookThumbnailGrid') && html.includes('button.onclick=()=>{bookPreviewIndex=index;renderBookPreviewPage()}'));
check('selected thumbnail reflects the current page accessibly', html.includes('aria-current') && html.includes('index===bookPreviewIndex?"page":"false"') && html.includes('Go to page '));
check('page navigation updates thumbnail selection without rebuilding all thumbnails', html.includes('function updateActiveBookThumbnail()') && html.includes('function renderBookPreviewPage()') && html.slice(html.indexOf('function renderBookPreviewPage()'), html.indexOf('function runPrintPreflight()')).includes('updateActiveBookThumbnail()'));
check('print preflight module evaluates blocking issues, warnings and page counts', preflight.includes('function evaluate(input)') && preflight.includes('issues') && preflight.includes('warnings') && preflight.includes('pageCount'));
check('PDF and package exports run the shared preflight and stop on blocking issues', html.includes('function buildInteriorForPackage(){let check=runPrintPreflight();if(!check.ok)') && html.includes('async function buildInteriorForPackage()'));
check('preflight checks artwork dimensions and estimated source resolution', preflight.includes('x.canvas.width!==d.pw||x.canvas.height!==d.ph') && preflight.includes('effectiveDpi||0)<300'));
check('preflight flags unsupported bleed and custom trim limits', preflight.includes('current interior PDF builder is non-bleed only') && preflight.includes('w<1||w>20||h<1||h>20'));
check('print preflight rules load as a separate shared module before the app', html.includes('./assets/print-preflight.js') && html.includes('CicanPrintPreflight.evaluate('));
check('print preflight regression suite covers independent scenarios', require('fs').readFileSync(path.join(root,'tests/print-preflight-regression.js'),'utf8').includes('unsafe raster dimensions block export'));
check('print preflight module is loaded before inline application code', html.indexOf('./assets/print-preflight.js') >= 0 && html.indexOf('./assets/print-preflight.js') < html.indexOf('<script>'));
check('shared book layout module loads as an independent script', /<script src=["']\.\/assets\/book-layout\.js["']><\/script>/.test(html) && html.indexOf('./assets/book-layout.js') < html.indexOf('<script>'));
check('external app modules are not nested inside script elements', !/<script[^>]*>\s*<script\b/i.test(html));
const bookLayout = fs.readFileSync(path.join(root, 'assets', 'book-layout.js'), 'utf8');
check('preview and PDF use the shared page planner, image-fit geometry and PDF renderer', html.includes('CicanBookLayout.buildPages(') && html.includes('CicanBookLayout.renderPdfPages(') && bookLayout.includes('function fitImage(') && bookLayout.includes('fitImage(page.item.canvas.width,page.item.canvas.height,pageWidth,pageHeight,.25)'));
check('book layout regression suite covers page order and image geometry', fs.readFileSync(path.join(root,'tests/book-layout-regression.js'),'utf8').includes('landscape artwork is contained without distortion') && fs.readFileSync(path.join(root,'tests/book-layout-regression.js'),'utf8').includes('PDF renderer creates exactly one PDF page per planned page'));

check('complete book package export is available in the book builder', html.includes('id="makeBookPackage"') && html.includes('Export complete book package (.zip)'));
check('package export reuses the same preflighted approved interior PDF builder', html.includes('async function buildInteriorForPackage()') && html.includes('doc.output("blob")') && html.includes('let check=runPrintPreflight();if(!check.ok)'));
check('book package includes details and a publishing checklist', html.includes('Book-Details.txt') && html.includes('PUBLISHING-CHECKLIST.txt'));
check('cover concept is clearly marked as not print-ready in the package', html.includes('Cover-Concept-NOT-PRINT-READY.png') && html.includes('not a final printer-template cover'));
check('package instructions explain that publishers usually require extracted separate files', html.includes('Do not upload this ZIP as the manuscript') && html.includes('upload the required files separately'));
console.log('\n' + passed + ' structural checks passed.');
if (process.exitCode) process.exit(process.exitCode);
