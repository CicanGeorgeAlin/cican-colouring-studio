(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.CicanPrintPreflight=api})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
function evaluate(input){
const d=input.dimensions||{},items=input.items||[],ready=items.filter(x=>x.done&&x.approved),finished=items.filter(x=>x.done),issues=[],warnings=[],notes=[];
if(!ready.length)issues.push("Approve at least one finished illustration.");
if(input.bleed==="yes")issues.push("The current interior PDF builder is non-bleed only. Select No bleed.");
if(input.trim==="custom"){const w=Number(input.customWidth),h=Number(input.customHeight);if(!Number.isFinite(w)||!Number.isFinite(h)||w<1||w>20||h<1||h>20)issues.push("Custom trim width and height must each be between 1 and 20 inches.")}
if(!d||!Number.isSafeInteger(d.pw)||!Number.isSafeInteger(d.ph)||d.pw<1||d.ph<1||d.pw>16384||d.ph>16384||d.pw*d.ph>12000000)issues.push("Selected output exceeds the studio processing limit (12 million pixels or 16,384 pixels per side).");
const bad=(!Number.isSafeInteger(d.pw)||!Number.isSafeInteger(d.ph))?[]:ready.filter(x=>!x.canvas||!x.done||x.canvas.width!==d.pw||x.canvas.height!==d.ph);if(bad.length)issues.push(bad.length+" approved illustration(s) are missing current artwork or do not match the selected output dimensions. Reprocess and approve them again.");
const low=ready.filter(x=>(x.quality?.effectiveDpi||0)<300);if(low.length)warnings.push(low.length+" approved photo(s) have estimated source detail below 300 DPI at the selected print size. Inspect the artwork closely; line-art output pixel dimensions do not restore missing source detail.");
if(input.fit==="cover")warnings.push("Fill page (crop edges) is selected. Check that important details near photo edges have not been cut off.");
if(finished.length>ready.length)notes.push((finished.length-ready.length)+" finished illustration(s) are not approved and will be excluded from the PDF.");
if(!String(input.title||"").trim())warnings.push("Book title is empty; the PDF will use the default title.");
if(!String(input.author||"").trim())warnings.push("Author name is empty; add the name you want printed.");
if(!issues.length&&!warnings.length&&!notes.length)notes.push("Selected pages and approved artwork pass these basic studio checks.");
return {ok:issues.length===0,issues,warnings,notes,approvedCount:ready.length,finishedCount:finished.length,pageCount:ready.length*2+(Number(input.frontPages)||0),dimensions:d};
}
return {evaluate};
});
