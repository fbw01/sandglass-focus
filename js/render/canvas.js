// Canvas element, sizing, and cached gradients/patterns.
import { $, rgba } from '../core/utils.js';
import { rt } from '../core/state.js';
import { curPal } from '../core/phases.js';

export const canvas=$('scene'),ctx=canvas.getContext('2d'),wrap=$('glassBtn');
export const view={dpr:1,s:1,cx:0,cy:0,halfW:280,halfH:330};
export function fit(){
  const r=wrap.getBoundingClientRect();
  if(r.width<10||r.height<10)return;
  view.dpr=Math.min(rt.dprCap,window.devicePixelRatio||1);
  canvas.width=Math.round(r.width*view.dpr);canvas.height=Math.round(r.height*view.dpr);
  view.s=Math.min(r.width/520,r.height/620);
  view.cx=r.width/2;view.cy=r.height/2-10*view.s;
  view.halfW=r.width/(2*view.s);view.halfH=r.height/(2*view.s);
}
if('ResizeObserver'in window)new ResizeObserver(fit).observe(wrap);
window.addEventListener('resize',fit);

export const G={};
export function rebuildPaint(){
  const p=curPal();
  G.sandU=ctx.createLinearGradient(-120,-190,70,10);
  G.sandU.addColorStop(0,p.light);G.sandU.addColorStop(.45,p.mid);G.sandU.addColorStop(1,p.deep);
  G.sandL=ctx.createLinearGradient(-120,10,80,200);
  G.sandL.addColorStop(0,p.light);G.sandL.addColorStop(.5,p.mid);G.sandL.addColorStop(1,p.deep);
  G.glass=ctx.createLinearGradient(-140,-210,140,210);
  G.glass.addColorStop(0,'rgba(255,255,255,.55)');G.glass.addColorStop(.5,rgba(p.glow,.3));G.glass.addColorStop(1,'rgba(255,255,255,.14)');
  G.glassFill=ctx.createLinearGradient(0,-190,0,190);
  G.glassFill.addColorStop(0,'rgba(210,230,255,.07)');G.glassFill.addColorStop(.5,'rgba(210,230,255,.025)');G.glassFill.addColorStop(1,'rgba(210,230,255,.07)');
  G.cap=ctx.createLinearGradient(-170,0,170,0);
  G.cap.addColorStop(0,'#3a2c17');G.cap.addColorStop(.22,'#8a6a3f');G.cap.addColorStop(.5,'#e8c987');G.cap.addColorStop(.78,'#8a6a3f');G.cap.addColorStop(1,'#3a2c17');
  G.pillarL=ctx.createLinearGradient(-158,0,-144,0);
  G.pillarL.addColorStop(0,'#332612');G.pillarL.addColorStop(.45,'#c9a562');G.pillarL.addColorStop(1,'#4a3820');
  G.pillarR=ctx.createLinearGradient(144,0,158,0);
  G.pillarR.addColorStop(0,'#4a3820');G.pillarR.addColorStop(.55,'#c9a562');G.pillarR.addColorStop(1,'#332612');
  G.glow=ctx.createRadialGradient(0,0,20,0,0,270);
  G.glow.addColorStop(0,rgba(p.glow,.32));G.glow.addColorStop(.55,rgba(p.glow,.1));G.glow.addColorStop(1,'rgba(0,0,0,0)');
  G.neckGlow=ctx.createRadialGradient(0,4,2,0,4,52);
  G.neckGlow.addColorStop(0,rgba(p.light,.5));G.neckGlow.addColorStop(1,'rgba(0,0,0,0)');
  G.shadow=ctx.createRadialGradient(0,240,10,0,240,160);
  G.shadow.addColorStop(0,'rgba(0,0,0,.5)');G.shadow.addColorStop(1,'rgba(0,0,0,0)');
  G.stream=ctx.createLinearGradient(0,0,0,190);
  G.stream.addColorStop(0,rgba(p.light,.95));G.stream.addColorStop(1,rgba(p.mid,.75));
  /* speckle tile */
  const t=document.createElement('canvas');t.width=t.height=96;const tc=t.getContext('2d');
  for(let i=0;i<900;i++){
    tc.fillStyle=i%3?rgba(p.light,Math.random()*.22):rgba(p.deep,Math.random()*.3);
    tc.fillRect(Math.random()*96,Math.random()*96,1.2,1.2);
  }
  G.tile=ctx.createPattern(t,'repeat');
}
