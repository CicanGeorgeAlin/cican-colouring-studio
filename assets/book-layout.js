(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.CicanBookLayout=api})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
function buildPages(approvedItems,frontPages){const pages=[],front=Math.max(0,Math.floor(Number(frontPages)||0));for(let p=0;p<front;p++)pages.push({type:p===0?"title":p===1?"copyright":"blank",label:p===0?"Title page":p===1?"Copyright page":"Blank opening page"});for(const item of approvedItems||[]){pages.push({type:"artwork",label:"Colouring page · "+(item.file?.name||"Untitled illustration"),item});pages.push({type:"reverse",label:"Blank reverse side"})}return pages}
function fitImage(sourceWidth,sourceHeight,pageWidth,pageHeight,margin=.25){const sw=Number(sourceWidth),sh=Number(sourceHeight),pw=Number(pageWidth),ph=Number(pageHeight),m=Number(margin);if(![sw,sh,pw,ph,m].every(Number.isFinite)||sw<=0||sh<=0||pw<=0||ph<=0||m<0||m*2>=pw||m*2>=ph)throw new Error("Invalid page or artwork dimensions");const scale=Math.min((pw-2*m)/sw,(ph-2*m)/sh),width=sw*scale,height=sh*scale;return {x:(pw-width)/2,y:(ph-height)/2,width,height,scale}}
return {buildPages,fitImage};
});
