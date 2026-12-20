// Hourglass geometry: profile curves -> sand-surface solvers and glass Path2Ds.
import { clamp, lerp } from './utils.js';
import { DESIGNS } from './config.js';
import { settings } from './state.js';

const BULB=190,NECK=7,N=96;
export function makeGeometry(CTRL){
function catmull(p0,p1,p2,p3,u){const u2=u*u,u3=u2*u;return .5*((2*p1)+(-p0+p2)*u+(2*p0-5*p1+4*p2-p3)*u2+(-p0+3*p1-3*p2+p3)*u3);}
const prof=[];
for(let i=0;i<N;i++){
  const t=i/(N-1);let k=0;
  while(k<CTRL.length-2&&t>CTRL[k+1][0])k++;
  const p0=CTRL[Math.max(0,k-1)],p1=CTRL[k],p2=CTRL[k+1],p3=CTRL[Math.min(CTRL.length-1,k+2)];
  const span=p2[0]-p1[0],u=span>0?clamp((t-p1[0])/span,0,1):0;
  prof.push({t,w:Math.max(2.5,catmull(p0[1],p1[1],p2[1],p3[1],u))});
}
const wAt=y=>{const t=clamp(Math.abs(y)/BULB,0,1)*(N-1);const i=Math.floor(t),f=t-i;return i>=N-1?prof[N-1].w:lerp(prof[i].w,prof[i+1].w,f);};

/* upper bulb: cumulative sand area vs surface height (area-honest glances) */
const cum=[0];
for(let i=1;i<N;i++)cum[i]=cum[i-1]+(prof[i-1].w+prof[i].w)*(BULB/(N-1));
const upperTotal=cum[N-1];
function fracToY(f){
  const target=clamp(f,0,1)*upperTotal;
  let lo=0,hi=N-1;
  while(lo<hi-1){const m=(lo+hi)>>1;if(cum[m]<=target)lo=m;else hi=m;}
  const span=cum[hi]-cum[lo],u=span>0?(target-cum[lo])/span:0;
  const t=(lo+u)/(N-1);
  return{y:-t*BULB,w:wAt(-t*BULB)};
}
function solveUpper(f,drain){
  let s=fracToY(f),d=0;
  if(drain&&f<0.985&&f>0.003){
    const shape=Math.min(1,f/0.04+0.15);
    d=Math.min(24,Math.abs(s.y)*0.42)*shape;
    s=fracToY(Math.min(1,f+(2/3)*s.w*d/upperTotal));
    d=Math.min(24,Math.abs(s.y)*0.42)*shape;
  }
  return{y:s.y,w:s.w,d};
}

/* lower bulb: cone pile, area table over apex height + flatten table */
const M0=Math.tan(34*Math.PI/180),COLS=[];
for(let x=0;x<=124;x+=2){
  let first=-1,last=-1;
  for(let i=0;i<N;i++)if(prof[i].w>=x){if(first<0)first=i;last=i;}
  if(first<0)continue;
  COLS.push({x,ytop:prof[first].t*BULB,ybot:prof[last].t*BULB,wt:x===0?1:2});
}
const colAt=x=>{const i=Math.min(COLS.length-1,Math.floor(Math.abs(x)/2));return COLS[i];};
function pileArea(ya,m){let a=0;for(const c of COLS){const top=Math.max(ya+m*c.x,c.ytop);if(c.ybot>top)a+=c.wt*(c.ybot-top)*2;}return a;}
const YA=[],YA_A=[];
for(let i=0;i<160;i++){const ya=lerp(BULB,6,i/159);YA.push(ya);YA_A.push(pileArea(ya,M0));}
const FM=[],FM_A=[];
for(let i=0;i<60;i++){const m=lerp(M0,0,i/59);FM.push(m);FM_A.push(pileArea(6,m));}
const lowerTotal=FM_A[59];
function bsearch(arr,v){let lo=0,hi=arr.length-1;if(v<=arr[0])return{v:arr===YA?YA[0]:FM[0],f:0};
  while(lo<hi-1){const m=(lo+hi)>>1;if(arr[m]<=v)lo=m;else hi=m;}
  const span=arr[hi]-arr[lo],u=span>0?(v-arr[lo])/span:0;return{lo,hi,u};}
function pileFor(e){
  const target=clamp(e,0,1)*lowerTotal;
  if(target<=YA_A[159]){const r=bsearch(YA_A,target);if(r.f===0)return{ya:YA[0],m:M0};
    return{ya:lerp(YA[r.lo],YA[r.hi],r.u),m:M0};}
  const r=bsearch(FM_A,target);if(r.f===0)return{ya:6,m:FM[0]};
  return{ya:6,m:lerp(FM[r.lo],FM[r.hi],r.u)};
}

/* glass paths */
function buildPath(mirrorUpperOnly){
  const p=new Path2D();
  if(mirrorUpperOnly==='upper'){
    p.moveTo(prof[N-1].w,-BULB);
    for(let i=N-2;i>=0;i--)p.lineTo(prof[i].w,-prof[i].t*BULB);
    for(let i=1;i<N;i++)p.lineTo(-prof[i].w,-prof[i].t*BULB);
    p.closePath();return p;
  }
  if(mirrorUpperOnly==='lower'){
    p.moveTo(NECK,0);
    for(let i=1;i<N;i++)p.lineTo(prof[i].w,prof[i].t*BULB);
    p.lineTo(-prof[N-1].w,BULB);
    for(let i=N-2;i>=0;i--)p.lineTo(-prof[i].w,prof[i].t*BULB);
    p.closePath();return p;
  }
  p.moveTo(prof[N-1].w,-BULB);
  for(let i=N-2;i>=0;i--)p.lineTo(prof[i].w,-prof[i].t*BULB);
  for(let i=1;i<N;i++)p.lineTo(prof[i].w,prof[i].t*BULB);
  p.lineTo(-prof[N-1].w,BULB);
  for(let i=N-2;i>=0;i--)p.lineTo(-prof[i].w,prof[i].t*BULB);
  for(let i=1;i<N;i++)p.lineTo(-prof[i].w,-prof[i].t*BULB);
  p.closePath();return p;
}
const glassPath=buildPath(),upperPath=buildPath('upper'),lowerPath=buildPath('lower');
const specU=new Path2D();specU.moveTo(-58,-36);specU.bezierCurveTo(-94,-62,-104,-104,-86,-148);
const specU2=new Path2D();specU2.moveTo(-48,-30);specU2.bezierCurveTo(-76,-52,-86,-92,-72,-134);
const specL=new Path2D();specL.moveTo(-58,36);specL.bezierCurveTo(-94,62,-104,104,-86,148);
const rimPath=new Path2D();rimPath.moveTo(prof[N-1].w-4,-BULB+4);
for(let i=N-2;i>=0;i--)rimPath.lineTo(prof[i].w-3,-prof[i].t*BULB);
for(let i=1;i<N;i++)rimPath.lineTo(prof[i].w-3,prof[i].t*BULB);

return{fracToY,solveUpper,pileFor,colAt,glassPath,upperPath,lowerPath,specU,specU2,specL,rimPath};
}

/* Current design's solvers/paths. Mutated by setDesign(); read as geo.xxx at draw time. */
export const geo={fracToY:null,solveUpper:null,pileFor:null,colAt:null,glassPath:null,upperPath:null,lowerPath:null,
  specU:null,specU2:null,specL:null,rimPath:null,FS:1,SX:1,PILLARS:true,FRAME:'pillars'};
export function setDesign(k){
  if(!DESIGNS[k])k='classic';
  settings.design=k;
  const d=DESIGNS[k],mw=Math.max(...d.ctrl.map(c=>c[1]));
  Object.assign(geo,makeGeometry(d.ctrl));
  geo.SX=mw/120;geo.FS=(mw+24)/144;geo.PILLARS=d.frame==='pillars';geo.FRAME=d.frame;
}
setDesign(settings.design);
