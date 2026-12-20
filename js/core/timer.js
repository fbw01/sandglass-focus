// Timer engine: phases, flips, completion handling, start/pause/refill/skip.
import { RM, clamp, lerp, easeOutCubic } from './utils.js';
import { PAL_KEYS, DES_KEYS } from './config.js';
import { settings, state, rt } from './state.js';
import { PHASES } from './phases.js';
import { setDesign } from './geometry.js';
import { saveAll, saveSoon } from './persistence.js';
import { grains, splashes, fanfare } from '../render/particles.js';
import { buzz, VIB } from '../features/vibration.js';
import { enterZen } from '../features/zen.js';
import { refreshControls, renderPips } from '../ui/readout.js';
import { renderLedger } from '../ui/ledger.js';
import { announce } from '../ui/feedback.js';
import { applyPhaseTheme, applyAtmo } from '../ui/theme.js';
import { syncSettingsUI } from '../ui/settings-panel.js';

export const FLIP_DUR=RM?260:1100;
export function remaining(now){
  if(state.status==='running')return Math.max(0,state.endAt-now);
  if(state.status==='paused')return state.pausedLeft;
  if(state.status==='flipping')return PHASES[state.flip.next].dur();
  return state.total;
}
export function displayF(now){
  if(state.status==='flipping')return 0;
  if(state.refill){
    const p=clamp((now-state.refill.t0)/state.refill.dur,0,1);
    if(p>=1)state.refill=null;else return lerp(state.refill.from,1,easeOutCubic(p));
  }
  return clamp(remaining(now)/state.total,0,1);
}
export function setPhase(p){state.phase=p;state.total=PHASES[p].dur();}
function beginFlip(now,next,autoRun,from,quiet){
  state.status='flipping';
  state.flip={t0:now,dur:FLIP_DUR,next,autoRun,from};
  state.refill=null;grains.length=0;splashes.length=0;
  refreshControls();
}
function rotateLook(){
  const nx=(a,c)=>a[(a.indexOf(c)+1)%a.length];
  settings.palette=nx(PAL_KEYS,settings.palette);
  settings.atmo=nx(['midnight','dusk','abyss'],settings.atmo);
  setDesign(nx(DES_KEYS,settings.design));grains.length=0;splashes.length=0;
  applyAtmo();syncSettingsUI();saveSoon();
}
function commitFlip(){
  const f=state.flip;
  if(f.from==='long')state.cycle=0;
  setPhase(f.next);
  if(f.next==='focus'&&f.from!=='focus')rotateLook();
  if(f.autoRun){state.status='running';state.endAt=f.t0+f.dur+state.total;state.pausedLeft=0;}
  else{state.status='idle';state.endAt=0;state.pausedLeft=0;}
  state.flip=null;
  applyPhaseTheme();renderPips();refreshControls();saveAll();
  announce(PHASES[state.phase].name+(state.status==='running'?' — sand is falling':' — ready when you are'));
}
function addLedger(ph,start,end,tot){
  rt.ledger.unshift({ph,start,end,mins:Math.round(tot/60000),task:ph==='focus'?rt.task:''});
  if(rt.ledger.length>120)rt.ledger.length=120;
}
function notifyDone(ph,nxt){
  if(!settings.notify||!('Notification'in window)||Notification.permission!=='granted'||!document.hidden)return;
  try{
    const n=new Notification('The sand has settled.',{silent:true,body:ph==='focus'
      ?`${Math.round(state.total/60000)} min of deep focus banked — ${PHASES[nxt].name.toLowerCase()} awaits.`
      :`${PHASES[ph].name} over — back to the desk when you're ready.`,tag:'sandglass'});
    n.onclick=()=>{window.focus();n.close();};
  }catch(e){}
}
function handleCompletion(tEnd,now){
  if(rt.zen)rt.lastTouch=Date.now();
  const ph=state.phase,tot=state.total;
  addLedger(ph,tEnd-tot,tEnd,tot);
  if(ph==='focus')state.cycle=Math.min(state.cycle+1,settings.rounds);
  const nxt=ph==='focus'?(state.cycle>=settings.rounds?'long':'short'):'focus';
  const silent=now-tEnd>2500;
  if(!silent){fanfare();buzz(nxt==='focus'?VIB.toFocus:VIB.toBreak);}
  notifyDone(ph,nxt);
  if(settings.autoFlow){
    if(now-tEnd>1200){ /* backlog while away: advance on the true timeline */
      if(ph==='long')state.cycle=0;
      setPhase(nxt);state.status='running';state.endAt=tEnd+state.total;
      applyPhaseTheme();
    }else beginFlip(now,nxt,true,ph,silent);
  }else{
    beginFlip(silent?now-FLIP_DUR-10:now,nxt,false,ph,silent);
  }
  renderLedger();renderPips();saveAll();
}
export function advanceClock(now){
  let guard=0;
  while(guard++<24){
    if(state.status==='flipping'){
      if(state.flip&&now>=state.flip.t0+state.flip.dur)commitFlip();else break;
    }else if(state.status==='running'&&now>=state.endAt){
      handleCompletion(state.endAt,now);
    }else break;
  }
}
export function start(){
  const now=Date.now();
  if(state.status==='idle'){state.endAt=now+state.total;}
  else if(state.status==='paused'){state.endAt=now+state.pausedLeft;}
  else return;
  state.status='running';state.pausedLeft=0;state.refill=null;
  refreshControls();saveAll();
}
export function pause(){
  if(state.status!=='running')return;
  state.pausedLeft=Math.max(0,state.endAt-Date.now());state.status='paused';
  refreshControls();saveAll();
}
export function mainAction(){
  if(state.status==='flipping')return;
  if(state.status==='running')pause();else{start();if(settings.zen)enterZen();}
}
export function refill(){
  if(state.status==='flipping')return;
  const now=Date.now(),f=displayF(now);
  state.status='idle';state.endAt=0;state.pausedLeft=0;
  state.refill={from:f,t0:now,dur:RM?150:700};
  grains.length=0;splashes.length=0;
  refreshControls();saveAll();
}
export function skip(){
  if(state.status==='flipping')return;
  const nxt=state.phase==='focus'?(state.cycle>=settings.rounds?'long':'short'):'focus';
  beginFlip(Date.now(),nxt,settings.autoFlow,state.phase,false);
  saveAll();
}
