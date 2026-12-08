(function(root){
"use strict";
function processGrayscale(gray,width,height,threshold){
 if(!gray||gray.length!==width*height||width<3||height<3)throw new Error("Invalid grayscale image dimensions");
 const magnitude=new Float32Array(width*height),direction=new Uint8Array(width*height),edge=new Uint8ClampedArray(width*height);
 for(let y=1;y<height-1;y++)for(let x=1;x<width-1;x++){
  const k=y*width+x;
  const gx=-gray[k-width-1]+gray[k-width+1]-2*gray[k-1]+2*gray[k+1]-gray[k+width-1]+gray[k+width+1];
  const gy=-gray[k-width-1]-2*gray[k-width]-gray[k-width+1]+gray[k+width-1]+2*gray[k+width]+gray[k+width+1];
  const angle=Math.atan2(gy,gx)*180/Math.PI,dir=((angle%180)+180)%180;
  magnitude[k]=Math.hypot(gx,gy);
  direction[k]=dir<22.5||dir>=157.5?0:dir<67.5?1:dir<112.5?2:3;
 }
 edge.fill(255);
 for(let y=1;y<height-1;y++)for(let x=1;x<width-1;x++){
  const k=y*width+x;let m1,m2;
  switch(direction[k]){
   case 0:m1=magnitude[k-1];m2=magnitude[k+1];break;
   case 1:m1=magnitude[k-width+1];m2=magnitude[k+width-1];break;
   case 2:m1=magnitude[k-width];m2=magnitude[k+width];break;
   default:m1=magnitude[k-width-1];m2=magnitude[k+width+1];
  }
  const mag=magnitude[k];
  if(mag>=threshold&&mag>=m1&&mag>=m2){const strength=Math.min(1,(mag-threshold)/(threshold*2));edge[k]=Math.round(255-strength*255)}
 }
 return edge;
}
root.CicanLineArt={processGrayscale};
if(typeof module!=="undefined"&&module.exports)module.exports=root.CicanLineArt;
})(typeof globalThis!=="undefined"?globalThis:this);
