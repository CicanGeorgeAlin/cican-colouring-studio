"use strict";
const assert=require("node:assert/strict");
const {processGrayscale}=require("../assets/line-art-engine.js");
function image(w,h,fn){const a=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)a[y*w+x]=fn(x,y);return a}
function countDark(a){let n=0;for(const v of a)if(v<255)n++;return n}
function test(name,fn){fn();process.stdout.write("PASS "+name+"\n")}
const w=64,h=64;
test("uniform image produces no false edges",()=>{const out=processGrayscale(image(w,h,()=>128),w,h,30);assert.equal(countDark(out),0)});
test("vertical step edge is detected",()=>{const out=processGrayscale(image(w,h,x=>x<32?0:255),w,h,30);assert.ok(countDark(out)>0);assert.ok(countDark(out)<h*3)});
test("horizontal step edge is detected",()=>{const out=processGrayscale(image(w,h,(_,y)=>y<32?0:255),w,h,30);assert.ok(countDark(out)>0);assert.ok(countDark(out)<w*3)});
test("diagonal step edge is detected",()=>{const out=processGrayscale(image(w,h,(x,y)=>x>y?255:0),w,h,30);assert.ok(countDark(out)>0);assert.ok(countDark(out)<w*h/3)});
test("output is deterministic",()=>{const src=image(w,h,(x,y)=>(x*7+y*13)%256);const a=processGrayscale(src,w,h,30),b=processGrayscale(src,w,h,30);assert.deepEqual(a,b)});
test("border pixels remain white",()=>{const out=processGrayscale(image(w,h,x=>x<32?0:255),w,h,30);for(let x=0;x<w;x++){assert.equal(out[x],255);assert.equal(out[(h-1)*w+x],255)}for(let y=0;y<h;y++){assert.equal(out[y*w],255);assert.equal(out[y*w+w-1],255)}});
test("invalid dimensions are rejected",()=>{assert.throws(()=>processGrayscale(new Float32Array(3),2,2,30),/Invalid grayscale/)});
