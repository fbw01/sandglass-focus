// Per-frame drawing of the hourglass scene.
import { RM, clamp, lerp, rgba, rr, easeOutCubic, easeInOutBack } from '../core/utils.js';
import { state, settings, rt } from '../core/state.js';
import { curPal } from '../core/phases.js';
import { LEVELS } from '../core/config.js';
import { geo } from '../core/geometry.js';
import { displayF } from '../core/timer.js';
import { canvas, ctx, view, G } from './canvas.js';
import { grains, splashes, bursts, rings, motes, spawnGrain, initMotes } from './particles.js';

let tilt=0,spawnAcc=0,lastFrame=Date.now();

export function draw(now){
  const{fracToY,solveUpper,pileFor,colAt,glassPath,upperPath,lowerPath,specU,specU2,specL,rimPath,FS,SX,PILLARS,FRAME}=geo;
  const dt=Math.min(.11,(now-lastFrame)/1000);lastFrame=now;
  const cw=canvas.width/view.dpr,ch=canvas.height/view.dpr;
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
  if(view.s<=0)return;
  ctx.setTransform(view.dpr*view.s,0,0,view.dpr*view.s,view.dpr*view.cx,view.dpr*view.cy);
  ctx.lineJoin='round';ctx.lineCap='round';
  const p=curPal();
  const f=displayF(now);
  const running=state.status==='running';
  const drain=running||state.status==='paused';
  const up=solveUpper(f,drain);
  const pile=pileFor(1-f);
  const glowBase=settings.glow/100;

  /* motes */
  if(!motes.length)initMotes();
  for(const m of motes){
    if(!RM){m.y+=m.vy*dt;m.sw+=dt*.7;m.x+=Math.sin(m.sw)*.12;
      if(m.y<-view.halfH-6){m.y=view.halfH+6;m.x=(Math.random()*2-1)*view.halfW;}}
    ctx.fillStyle=rgba(p.light,m.a);ctx.beginPath();ctx.arc(m.x,m.y,m.r,0,7);ctx.fill();
  }
  /* glow behind */
  const pulse=.5+.1*Math.sin(now*.0008)+(running?.14:0)+(rt.hover?.08:0)+(state.flip?.18:0);
  ctx.globalAlpha=clamp(glowBase*pulse,0,1);
  ctx.fillStyle=G.glow;ctx.fillRect(-280,-300,560,620);ctx.globalAlpha=1;
  /* floor shadow */
  ctx.fillStyle=G.shadow;ctx.beginPath();ctx.ellipse(0,242,158,17,0,0,7);ctx.fill();

  /* rotation: flip + gentle pointer tilt */
  tilt=lerp(tilt,state.flip?0:rt.tiltTarget,.08);
  let theta=tilt,squash=1;
  if(state.flip){
    const pr=clamp((now-state.flip.t0)/state.flip.dur,0,1);
    theta+=Math.PI*(RM?pr:easeInOutBack(pr));
    squash=1-.045*Math.sin(pr*Math.PI);
  }
  ctx.save();ctx.rotate(theta);ctx.scale(squash,squash);

  /* pillars */
  if(PILLARS){ctx.save();ctx.scale(FS,1);ctx.fillStyle=G.pillarL;rr(ctx,-158,-192,14,384,6);ctx.fill();
  ctx.fillStyle=G.pillarR;rr(ctx,144,-192,14,384,6);ctx.fill();
  ctx.fillStyle=G.cap;
  [[-160,-166],[142,-166],[-160,158],[142,158]].forEach(([x,y])=>{rr(ctx,x,y,18,8,3);ctx.fill();});ctx.restore();}
  if(FRAME==='rods'){
    ctx.save();ctx.scale(FS,1);
    ctx.fillStyle=G.pillarL;rr(ctx,-153,-192,6,384,3);ctx.fill();
    ctx.fillStyle=G.pillarR;rr(ctx,147,-192,6,384,3);ctx.fill();
    ctx.fillStyle=G.cap;
    [-150,150].forEach(x=>[-194,194].forEach(y=>{ctx.beginPath();ctx.arc(x,y,8,0,7);ctx.fill();}));
    ctx.restore();
  }

  /* glass body */
  ctx.fillStyle=G.glassFill;ctx.fill(glassPath);

  /* upper sand */
  if(f>0.004){
    ctx.save();ctx.clip(upperPath);
    ctx.beginPath();
    ctx.moveTo(-160,up.y);ctx.lineTo(-up.w*.92,up.y);
    ctx.bezierCurveTo(-up.w*.45,up.y,-up.w*.2,up.y+up.d,0,up.y+up.d);
    ctx.bezierCurveTo(up.w*.2,up.y+up.d,up.w*.45,up.y,up.w*.92,up.y);
    ctx.lineTo(160,up.y);ctx.lineTo(160,4);ctx.lineTo(-160,4);ctx.closePath();
    ctx.fillStyle=G.sandU;ctx.fill();
    ctx.strokeStyle='rgba(40,20,5,.22)';ctx.lineWidth=7;ctx.stroke(upperPath);
    ctx.globalAlpha=.55;ctx.fillStyle=G.tile;ctx.fillRect(-130,-192,260,196);ctx.globalAlpha=1;
    ctx.beginPath();ctx.moveTo(-up.w*.92,up.y);
    ctx.bezierCurveTo(-up.w*.45,up.y,-up.w*.2,up.y+up.d,0,up.y+up.d);
    ctx.bezierCurveTo(up.w*.2,up.y+up.d,up.w*.45,up.y,up.w*.92,up.y);
    ctx.strokeStyle=rgba(p.light,.7);ctx.lineWidth=1.6;ctx.stroke();
    if(!drain&&f>.1){ /* idle glint on the settled surface */
      const gx=Math.sin(now*.0005)*up.w*.5,ga=(Math.sin(now*.002)+1)*.22;
      ctx.fillStyle=rgba('#ffffff',ga);ctx.beginPath();ctx.arc(gx,up.y+2,1.6,0,7);ctx.fill();
    }
    ctx.restore();
  }
  /* lower pile */
  if(f<0.999){
    const crater=(running&&(1-f)>0.015)?5:0;
    ctx.save();ctx.clip(lowerPath);
    ctx.beginPath();
    ctx.moveTo(-160,pile.ya+pile.m*160);ctx.lineTo(-14,pile.ya+pile.m*14);
    ctx.quadraticCurveTo(0,pile.ya+crater+2,14,pile.ya+pile.m*14);
    ctx.lineTo(160,pile.ya+pile.m*160);ctx.lineTo(160,220);ctx.lineTo(-160,220);ctx.closePath();
    ctx.fillStyle=G.sandL;ctx.fill();
    ctx.strokeStyle='rgba(40,20,5,.22)';ctx.lineWidth=7;ctx.stroke(lowerPath);
    ctx.globalAlpha=.55;ctx.fillStyle=G.tile;ctx.fillRect(-130,0,260,196);ctx.globalAlpha=1;
    ctx.beginPath();ctx.moveTo(-Math.min(120,160),pile.ya+pile.m*Math.min(120,160));
    ctx.lineTo(-14,pile.ya+pile.m*14);ctx.quadraticCurveTo(0,pile.ya+crater+2,14,pile.ya+pile.m*14);
    ctx.lineTo(120,pile.ya+pile.m*120);
    ctx.strokeStyle=rgba(p.light,.6);ctx.lineWidth=1.5;ctx.stroke();
    ctx.restore();
  }

  /* stream + grains */
  const pileSurf=x=>{const c=colAt(x);return Math.max(pile.ya+pile.m*Math.abs(x),c?c.ytop:0);};
  if(running&&f>0.002){
    const endY=Math.min(pile.ya+((1-f)>0.015?5:0),186);
    const wob=Math.sin(now*.013)*.7;
    ctx.strokeStyle=G.stream;ctx.globalAlpha=.16;ctx.lineWidth=6;
    ctx.beginPath();ctx.moveTo(wob*.4,2);ctx.lineTo(wob,endY);ctx.stroke();
    ctx.globalAlpha=.95;ctx.lineWidth=2.4;
    ctx.beginPath();ctx.moveTo(wob*.4,2);ctx.lineTo(wob,endY);ctx.stroke();ctx.globalAlpha=1;
    ctx.globalAlpha=.2+.25*glowBase;ctx.fillStyle=G.neckGlow;ctx.fillRect(-52,-48,104,104);ctx.globalAlpha=1;
    spawnAcc+=(10+settings.flow*1.6)*(RM?.4:1)*dt;
    while(spawnAcc>=1&&grains.length<240){spawnAcc--;spawnGrain();}
  }
  for(let i=grains.length-1;i>=0;i--){
    const g=grains[i];
    if(running){
      g.vy+=900*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;
      if(g.y>=pileSurf(g.x)-1){
        if(Math.random()<.35&&splashes.length<90)
          splashes.push({x:g.x,y:g.y-1,vx:(Math.random()-.5)*70,vy:-(25+Math.random()*70),life:0,max:.3+Math.random()*.15,r:.7+Math.random()*.6,c:g.c});
        grains[i]=grains[grains.length-1];grains.pop();continue;
      }
    }
    ctx.globalAlpha=g.a*(drain?1:.8);ctx.fillStyle=g.c;
    ctx.fillRect(g.x-g.r/2,g.y-g.r/2,g.r,g.r);
  }
  ctx.globalAlpha=1;
  for(let i=splashes.length-1;i>=0;i--){
    const s=splashes[i];
    if(running){s.life+=dt;s.vy+=700*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;}
    if(s.life>=s.max||s.y>pileSurf(s.x)+2){splashes[i]=splashes[splashes.length-1];splashes.pop();continue;}
    ctx.globalAlpha=.8*(1-s.life/s.max);ctx.fillStyle=s.c;
    ctx.fillRect(s.x-s.r/2,s.y-s.r/2,s.r,s.r);
  }
  ctx.globalAlpha=1;

  /* glass shine & rim */
  ctx.strokeStyle=G.glass;ctx.lineWidth=2.2;ctx.stroke(glassPath);
  ctx.strokeStyle=rgba(p.glow,.2);ctx.lineWidth=1.6;ctx.stroke(rimPath);
  ctx.save();ctx.scale(SX,1);ctx.strokeStyle='rgba(255,255,255,.2)';ctx.lineWidth=4.5;ctx.stroke(specU);ctx.stroke(specL);
  ctx.strokeStyle='rgba(255,255,255,.34)';ctx.lineWidth=1.4;ctx.stroke(specU2);ctx.restore();

  /* brass caps */
  ctx.fillStyle=G.cap;
  ctx.save();ctx.scale(FS,1);
  rr(ctx,-172,-218,344,28,9);ctx.fill();
  rr(ctx,-172,190,344,28,9);ctx.fill();
  ctx.strokeStyle='rgba(255,240,200,.35)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(-160,-214);ctx.lineTo(160,-214);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-160,194);ctx.lineTo(160,194);ctx.stroke();
  ctx.fillStyle='rgba(40,26,10,.55)';
  [-150,150].forEach(x=>{ctx.beginPath();ctx.arc(x,-204,2.4,0,7);ctx.fill();ctx.beginPath();ctx.arc(x,204,2.4,0,7);ctx.fill();});ctx.restore();
  ctx.restore();

  /* remaining-time lines etched on the glass (do not flip) */
  const lineAlpha=state.flip?clamp(1-(now-state.flip.t0)/300,0,1):1;
  if(lineAlpha>0){
    ctx.save();ctx.clip(upperPath);
    LEVELS.forEach(L=>{
      const y=fracToY(L.fr).y,passed=L.fr>f+.002;
      let a=passed?.28:.95,w=3.4;
      if(rt.cueFlash&&rt.cueFlash.fr===L.fr){
        const q=(now-rt.cueFlash.t0)/rt.cueFlash.dur;
        if(q<1){a=1;w=3.4+4*(Math.sin(q*rt.cueFlash.dur/1000*2.4)*.5+.5)*(1-q*.6);}else rt.cueFlash=null;
      }
      ctx.globalAlpha=a*lineAlpha;ctx.strokeStyle=L.c;ctx.lineWidth=w;
      ctx.beginPath();ctx.moveTo(-160,y);ctx.lineTo(160,y);
      ctx.globalAlpha=a*lineAlpha*.28;ctx.lineWidth=w+6;ctx.stroke();
      ctx.globalAlpha=a*lineAlpha;ctx.lineWidth=w;ctx.stroke();
    });
    ctx.restore();ctx.globalAlpha=1;
  }

  /* completion bursts & rings */
  for(let i=bursts.length-1;i>=0;i--){
    const b=bursts[i];b.life+=dt;b.vy+=170*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.life>=b.max){bursts[i]=bursts[bursts.length-1];bursts.pop();continue;}
    ctx.globalAlpha=(1-b.life/b.max)*.9;ctx.fillStyle=b.c;
    ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,7);ctx.fill();
  }
  for(let i=rings.length-1;i>=0;i--){
    const r=rings[i],pr=(now-r.t0)/r.dur;
    if(pr>=1){rings.splice(i,1);continue;}
    ctx.globalAlpha=(1-pr)*.5;ctx.strokeStyle=r.c;ctx.lineWidth=2.5*(1-pr)+.5;
    ctx.beginPath();ctx.arc(0,0,lerp(r.r0,r.r1,easeOutCubic(pr)),0,7);ctx.stroke();
  }
  ctx.globalAlpha=1;
}
