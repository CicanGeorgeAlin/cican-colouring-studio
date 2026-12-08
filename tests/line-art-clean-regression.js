"use strict";
const assert=require("node:assert/strict");
const {processGrayscaleClean}=require("../assets/line-art-clean.js");
function image(w,h,fn){const a=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)a[y*w+x]=fn(x,y);return a}
function dark(a){let n=0;for(const v of a)if(v===0)n++;return n}
function test(name,fn){fn();console.log("PASS "+name)}
const w=96,h=96;
test("uniform photograph produces a blank white page",()=>assert.equal(dark(processGrayscaleClean(image(w,h,()=>128),w,h)),0));
test("vertical contour survives edge-preserving smoothing",()=>assert.ok(dark(processGrayscaleClean(image(w,h,x=>x<48?0:255),w,h))>0));
test("horizontal contour survives edge-preserving smoothing",()=>assert.ok(dark(processGrayscaleClean(image(w,h,(_,y)=>y<48?0:255),w,h))>0));
test("diagonal contour survives non-maximum suppression",()=>assert.ok(dark(processGrayscaleClean(image(w,h,(x,y)=>x>y?255:0),w,h))>0));
test("output contains only pure black and white pixels",()=>assert.ok([...processGrayscaleClean(image(w,h,(x,y)=>x>y?255:0),w,h)].every(v=>v===0||v===255)));
test("outer border remains white",()=>{const a=processGrayscaleClean(image(w,h,x=>x<48?0:255),w,h);for(let x=0;x<w;x++){assert.equal(a[x],255);assert.equal(a[(h-1)*w+x],255)}for(let y=0;y<h;y++){assert.equal(a[y*w],255);assert.equal(a[y*w+w-1],255)}});
test("bilateral smoothing suppresses isolated pixel noise",()=>{const src=image(w,h,(x,y)=>{const base=x<48?70:185;return base+((x*37+y*71+x*y*13)%31)-15});const result=processGrayscaleClean(src,w,h,{detail:"balanced"});assert.ok(dark(result)<w*h*.05,"photo noise created too many black pixels")});
test("invalid image dimensions are rejected",()=>assert.throws(()=>processGrayscaleClean(new Float32Array(2),2,2),/Invalid/));
test("fine, balanced and bold modes are deterministic",()=>{const src=image(w,h,(x,y)=>(x*7+y*13)%256);for(const detail of ["fine","balanced","bold"]){const a=processGrayscaleClean(src,w,h,{detail}),b=processGrayscaleClean(src,w,h,{detail});assert.deepEqual(a,b)}});
