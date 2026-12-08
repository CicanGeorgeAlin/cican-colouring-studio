#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const preflight=require("../assets/print-preflight.js");
const dims={w:8.5,h:11,d:300,pw:2550,ph:3300};
const artwork=()=>({done:true,approved:true,canvas:{width:2550,height:3300},quality:{effectiveDpi:300}});
const base={dimensions:dims,items:[artwork()],bleed:"no",trim:"8.5x11",customWidth:8.5,customHeight:11,fit:"contain",title:"Test Book",author:"CICAN",frontPages:2};
function run(name,input,expect){const result=preflight.evaluate(input);for(const key of ["ok","issues","warnings","notes"])if(expect[key]!==undefined)assert.deepEqual(result[key],expect[key],name+" "+key);console.log("PASS "+name);return result}
run("valid approved artwork passes basic checks",{...base},{ok:true,issues:[],warnings:[]});
run("no approved artwork blocks export",{...base,items:[]},{ok:false,issues:["Approve at least one finished illustration."]});
run("bleed selection blocks unsupported interior PDF",{...base,bleed:"yes"},{ok:false,issues:["The current interior PDF builder is non-bleed only. Select No bleed."]});
run("stale artwork dimensions block export",{...base,items:[{...artwork(),canvas:{width:100,height:100}}]},{ok:false,issues:["1 approved illustration(s) are missing current artwork or do not match the selected output dimensions. Reprocess and approve them again."]});
run("low source resolution is a warning not a blocker",{...base,items:[{...artwork(),quality:{effectiveDpi:180}}]},{ok:true,warnings:["1 approved photo(s) have estimated source detail below 300 DPI at the selected print size. Inspect the artwork closely; line-art output pixel dimensions do not restore missing source detail."]});
run("crop mode creates a review warning",{...base,fit:"cover"},{ok:true,warnings:["Fill page (crop edges) is selected. Check that important details near photo edges have not been cut off."]});
run("finished unapproved artwork is counted but excluded",{...base,items:[artwork(),{done:true,approved:false,canvas:{width:2550,height:3300}}]},{ok:true,notes:["1 finished illustration(s) are not approved and will be excluded from the PDF." ]});
run("invalid custom trim blocks export",{...base,trim:"custom",customWidth:21,customHeight:11},{ok:false,issues:["Custom trim width and height must each be between 1 and 20 inches."]});
run("unsafe raster dimensions block export",{...base,dimensions:{...dims,pw:5000,ph:5000},items:[{...artwork(),canvas:{width:5000,height:5000}}]},{ok:false,issues:["Selected output exceeds the studio processing limit (12 million pixels or 16,384 pixels per side)."]});
run("missing dimension data blocks export without crashing",{...base,dimensions:null},{ok:false,issues:["Selected output exceeds the studio processing limit (12 million pixels or 16,384 pixels per side)."]});
const summary=preflight.evaluate(base);assert.equal(summary.pageCount,4);assert.equal(summary.approvedCount,1);console.log("PASS expected page count and approved count");
