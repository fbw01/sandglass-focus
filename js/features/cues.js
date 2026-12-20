// Passive heads-ups at halfway and 10% left.
import { $ } from '../core/utils.js';
import { settings, state, rt } from '../core/state.js';
import { LEVELS } from '../core/config.js';
import { saveSoon } from '../core/persistence.js';
import { rings } from '../render/particles.js';
import { buzz, VIB } from './vibration.js';

let cueHalf=false,cueTen=false;
export function headsUp(fr){
  buzz(fr>=.5?VIB.half:VIB.ten);
  if(!settings.heads)return;
  const t=Date.now(),L=LEVELS.find(l=>l.fr===fr);
  rt.cueFlash={fr,t0:t,dur:fr<.2?9200:4600};
  if(rt.zen){rt.lastTouch=t+(fr<.2?5800:1500);if(rt.zenDark){rt.zenDark=false;rt.dimLevel=0;$('dimmer').style.opacity=0;}} /* wake like a touch */
  rings.push({t0:t,dur:3200,r0:30,r1:210,c:L.c});
  const el=$('pulse');
  el.classList.remove('go');el.style.setProperty('--pn',fr>=.5?1:2);
  void el.offsetWidth;el.classList.add('go');
}
export function cueCheck(now){
  if(state.status!=='running'){
    if(state.status==='idle'||state.status==='flipping')cueHalf=cueTen=false;
    return;
  }
  const tot=state.total;if(tot<20000)return;
  const left=state.endAt-now;
  if(cueHalf&&left>tot*.5+1500)cueHalf=false;   /* refilled */
  if(cueTen&&left>tot*.1+1500)cueTen=false;
  if(!cueHalf&&left<=tot*.5){cueHalf=true;if(left>tot*.5-30000)headsUp(.5);}   /* late crossings stay silent */
  if(!cueTen&&left<=tot*.1){cueTen=true;if(left>0&&left>tot*.1-30000)headsUp(.1);}
}

export function initCues(){
  setInterval(()=>cueCheck(Date.now()),500);
  $('tHeads').addEventListener('change',e=>{settings.heads=e.target.checked;saveSoon();});
}
