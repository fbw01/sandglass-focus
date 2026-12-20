// Falling grains, splashes, completion bursts, rings and ambient motes.
import { RM } from '../core/utils.js';
import { curPal } from '../core/phases.js';
import { view } from './canvas.js';

export const grains=[],splashes=[],bursts=[],rings=[],motes=[];
export function spawnGrain(){
  const p=curPal();
  grains.push({x:(Math.random()-.5)*2.6,y:2,vx:(Math.random()-.5)*12,vy:55+Math.random()*65,
    r:.8+Math.random()*1.15,c:Math.random()<.6?p.mid:(Math.random()<.5?p.light:p.deep),a:.55+Math.random()*.45});
}
export function fanfare(){
  const p=curPal();
  for(let i=0;i<(RM?14:46);i++){
    const an=Math.random()*Math.PI*2,sp=60+Math.random()*150;
    bursts.push({x:0,y:0,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp-40,life:0,max:.8+Math.random()*.7,
      r:1+Math.random()*1.8,c:Math.random()<.5?p.light:p.glow});
  }
  rings.push({t0:Date.now(),dur:750,r0:16,r1:170,c:p.glow});
}
export function initMotes(){
  motes.length=0;
  const n=RM?10:34;
  for(let i=0;i<n;i++)motes.push({x:(Math.random()*2-1)*view.halfW,y:(Math.random()*2-1)*view.halfH,
    vy:-(3+Math.random()*8),sw:Math.random()*Math.PI*2,r:.7+Math.random()*1.6,a:.04+Math.random()*.1});
}
