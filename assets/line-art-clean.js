(function(root){
"use strict";
function processGrayscaleClean(gray,width,height,options={}){
 if(!gray||gray.length!==width*height||width<5||height<5)throw new Error("Invalid grayscale image dimensions");
 const n=width*height,smoothed=new Float32Array(n),magnitude=new Float32Array(n),direction=new Uint8Array(n),suppressed=new Float32Array(n),out=new Uint8ClampedArray(n);
 const detail=options.detail||"balanced",rangeSigma=detail==="fine"?38:detail==="bold"?22:30,spatial=[[1,2,3,2,1],[2,4,5,4,2],[3,5,6,5,3],[2,4,5,4,2],[1,2,3,2,1]];
 // Edge-preserving 5x5 bilateral smoothing suppresses sensor grain while retaining strong boundaries.
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const k=y*width+x,center=gray[k];let sum=0,weight=0;
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
   const xx=Math.max(0,Math.min(width-1,x+dx)),yy=Math.max(0,Math.min(height-1,y+dy)),v=gray[yy*width+xx],diff=v-center;
   const w=spatial[dy+2][dx+2]*Math.exp(-(diff*diff)/(2*rangeSigma*rangeSigma));sum+=v*w;weight+=w;
  }
  smoothed[k]=sum/weight;
 }
 const bins=new Uint32Array(1024);
 for(let y=1;y<height-1;y++)for(let x=1;x<width-1;x++){
  const k=y*width+x,gx=-smoothed[k-width-1]+smoothed[k-width+1]-2*smoothed[k-1]+2*smoothed[k+1]-smoothed[k+width-1]+smoothed[k+width+1],gy=-smoothed[k-width-1]-2*smoothed[k-width]-smoothed[k-width+1]+smoothed[k+width-1]+2*smoothed[k+width]+smoothed[k+width+1],a=((Math.atan2(gy,gx)*180/Math.PI%180)+180)%180;
  magnitude[k]=Math.hypot(gx,gy);direction[k]=a<22.5||a>=157.5?0:a<67.5?1:a<112.5?2:3;
 }
 for(let y=1;y<height-1;y++)for(let x=1;x<width-1;x++){
  const k=y*width+x,d=direction[k];let a,b;
  if(d===0){a=magnitude[k-1];b=magnitude[k+1]}else if(d===1){a=magnitude[k-width+1];b=magnitude[k+width-1]}else if(d===2){a=magnitude[k-width];b=magnitude[k+width]}else{a=magnitude[k-width-1];b=magnitude[k+width+1]}
  const v=magnitude[k];if(v>=a&&v>=b&&v>0){suppressed[k]=v;bins[Math.min(1023,Math.floor(v))]++}
 }
 let total=0;for(const v of bins)total+=v;
 if(!total){out.fill(255);return out}
 const percentile=detail==="fine"?.82:detail==="bold"?.92:.87,target=Math.max(1,Math.ceil(total*percentile));let cumulative=0,high=40;
 for(let i=0;i<bins.length;i++){cumulative+=bins[i];if(cumulative>=target){high=i;break}}
 high=Math.max(detail==="fine"?24:detail==="bold"?58:38,Math.min(high,230));const low=high*(detail==="fine"?.38:.45),state=new Uint8Array(n),queue=new Int32Array(n);let head=0,tail=0;
 for(let k=0;k<n;k++)if(suppressed[k]>=high){state[k]=2;queue[tail++]=k}else if(suppressed[k]>=low)state[k]=1;
 // Hysteresis connects weak contour segments only when they touch a strong contour.
 while(head<tail){const k=queue[head++],x=k%width,y=(k/width)|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const xx=x+dx,yy=y+dy;if(xx<1||yy<1||xx>=width-1||yy>=height-1)continue;const q=yy*width+xx;if(state[q]===1){state[q]=2;queue[tail++]=q}}}
 // Remove isolated specks while preserving short details connected to meaningful contours.
 const seen=new Uint8Array(n),component=new Int32Array(n),minSize=detail==="fine"?2:detail==="bold"?5:3;
 for(let k=0;k<n;k++){if(state[k]!==2||seen[k])continue;let count=0,h=0,t=0;component[t++]=k;seen[k]=1;while(h<t){const q=component[h++];count++;const x=q%width,y=(q/width)|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const xx=x+dx,yy=y+dy;if(xx<1||yy<1||xx>=width-1||yy>=height-1)continue;const z=yy*width+xx;if(state[z]===2&&!seen[z]){seen[z]=1;component[t++]=z}}}if(count>=minSize)for(let j=0;j<t;j++)out[component[j]]=0}
 for(let x=0;x<width;x++){out[x]=255;out[(height-1)*width+x]=255}for(let y=0;y<height;y++){out[y*width]=255;out[y*width+width-1]=255}
 return out;
}
root.CicanCleanLineArt={processGrayscaleClean};
if(typeof module!=="undefined"&&module.exports)module.exports=root.CicanCleanLineArt;
})(typeof globalThis!=="undefined"?globalThis:this);
