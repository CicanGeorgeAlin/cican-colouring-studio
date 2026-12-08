#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const layout=require("../assets/book-layout.js");
const a={file:{name:"first.jpg"}},b={file:{name:"second.jpg"}};
function test(name,fn){fn();console.log("PASS "+name)}
test("two opening pages precede artwork and reverse pages",()=>{const p=layout.buildPages([a,b],2);assert.deepEqual(p.map(x=>x.type),["title","copyright","artwork","reverse","artwork","reverse"]);assert.equal(p[2].item,a);assert.equal(p[4].item,b)});
test("four opening pages preserve two explicit blank pages",()=>{const p=layout.buildPages([a],4);assert.deepEqual(p.slice(0,4).map(x=>x.type),["title","copyright","blank","blank"]);assert.equal(p.length,6)});
test("zero opening pages still includes illustration and reverse",()=>{assert.deepEqual(layout.buildPages([a],0).map(x=>x.type),["artwork","reverse"])});
test("page plan supports zero artwork without inventing pages",()=>{assert.deepEqual(layout.buildPages([],2).map(x=>x.type),["title","copyright"])});
test("portrait artwork is contained and centred inside margins",()=>{const r=layout.fitImage(1000,2000,8.5,11,.25);assert.ok(r.width<=8&&r.height<=10.5);assert.ok(Math.abs(r.x-(8.5-r.width)/2)<1e-10);assert.ok(Math.abs(r.y-(11-r.height)/2)<1e-10)});
test("landscape artwork is contained without distortion",()=>{const r=layout.fitImage(2000,1000,8.5,11,.25);assert.ok(r.width<=8&&r.height<=10.5);assert.ok(Math.abs(r.width/r.height-2)<1e-10)});
test("square artwork uses the limiting page dimension",()=>{const r=layout.fitImage(500,500,8.5,11,.25);assert.ok(Math.abs(r.width-r.height)<1e-10);assert.equal(r.width,8)});
test("invalid image or page dimensions are rejected",()=>{assert.throws(()=>layout.fitImage(0,20,8.5,11),/Invalid/);assert.throws(()=>layout.fitImage(10,20,1,1,.5),/Invalid/)});
