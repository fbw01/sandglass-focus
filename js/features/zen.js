// Focus view: hourglass only, fades to black when idle, wakes on touch.
import { $ } from '../core/utils.js';
import { settings, rt } from '../core/state.js';
import { saveSoon } from '../core/persistence.js';
import { mainAction } from '../core/timer.js';
import { fit } from '../render/canvas.js';
import { applyEco } from './battery.js';
import { syncSettingsUI } from '../ui/settings-panel.js';

export function enterZen(){
  if(rt.zen)return;
  rt.zen=true;rt.zenDark=false;rt.zenHidden=false;rt.dimLevel=0;rt.lastTouch=Date.now();
  document.body.classList.add('zen');$('dimmer').style.opacity=0;$('zenUi').classList.remove('hide');
  window.scrollTo(0,0);applyEco();
  try{const el=document.documentElement;
    if(el.requestFullscreen&&!document.fullscreenElement)el.requestFullscreen().then(()=>{rt.fsOn=true;}).catch(()=>{});}catch(e){}
}
export function exitZen(){
  if(!rt.zen)return;
  rt.zen=false;rt.zenDark=false;rt.dimLevel=0;
  document.body.classList.remove('zen');$('dimmer').style.opacity=0;
  if(document.fullscreenElement&&rt.fsOn){rt.fsOn=false;try{document.exitFullscreen();}catch(e){}}
  applyEco();setTimeout(fit,60);
}

export function initZen(){
  const poke=e=>{
    if(!rt.zen)return;
    if(e.type==='mousemove'){if(Math.abs(e.movementX)+Math.abs(e.movementY)>=3)rt.lastTouch=Date.now();return;}
    const wasDim=rt.dimLevel>.02;
    rt.lastTouch=Date.now();
    if(rt.zenDark){rt.zenDark=false;rt.dimLevel=0;$('dimmer').style.opacity=0;}
    if(wasDim){e.stopPropagation();e.preventDefault();rt.swallowAt=Date.now();} /* first touch only wakes */
  };
  ['pointerdown','keydown','wheel'].forEach(t=>window.addEventListener(t,poke,{capture:true,passive:false}));
  window.addEventListener('mousemove',poke,{passive:true});
  window.addEventListener('click',e=>{if(rt.zen&&Date.now()-rt.swallowAt<700){e.stopPropagation();e.preventDefault();}},true);
  window.addEventListener('keydown',e=>{if(rt.zen&&e.key==='Escape'&&!e.repeat)exitZen();});
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&rt.zen&&rt.fsOn){rt.fsOn=false;exitZen();}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&rt.zen)rt.lastTouch=Date.now();});
  $('zenPause').addEventListener('click',mainAction);
  $('zenLeave').addEventListener('click',exitZen);
  $('tZen').addEventListener('change',e=>{settings.zen=e.target.checked;saveSoon();});
  document.querySelectorAll('#dimSeg button').forEach(b=>b.addEventListener('click',()=>{
    settings.dim=+b.dataset.dim;syncSettingsUI();saveSoon();rt.lastTouch=Date.now();
  }));

  document.querySelectorAll('#floorSeg button').forEach(b=>b.addEventListener('click',()=>{
    settings.floor=+b.dataset.floor;syncSettingsUI();saveSoon();rt.lastTouch=Date.now();
  }));
}
