// The tuning bench: sliders, design picker, swatches, toggles.
import { $, clamp } from '../core/utils.js';
import { PALETTES, PAL_KEYS, DESIGNS, DES_KEYS } from '../core/config.js';
import { settings, state, resetSettings } from '../core/state.js';
import { PHASES } from '../core/phases.js';
import { makeGeometry, setDesign } from '../core/geometry.js';
import { saveAll, saveSoon } from '../core/persistence.js';
import { grains, splashes } from '../render/particles.js';
import { applyEco } from '../features/battery.js';
import { refreshControls, renderPips } from './readout.js';
import { applyAtmo, applyPhaseTheme } from './theme.js';
import { toast, toastAppliedNext } from './feedback.js';

function setSliderFill(el){const p=(el.value-el.min)/(el.max-el.min)*100;el.style.setProperty('--p',p+'%');}
export function syncSettingsUI(){
  $('rFocus').value=settings.focus;$('oFocus').textContent=settings.focus+' min';
  $('rShort').value=settings.short;$('oShort').textContent=settings.short+' min';
  $('rLong').value=settings.long;$('oLong').textContent=settings.long+' min';
  ['rFocus','rShort','rLong'].forEach(id=>setSliderFill($(id)));
  document.querySelectorAll('.design-btn').forEach(b=>{const on=b.dataset.des===settings.design;b.classList.toggle('on',on);b.setAttribute('aria-checked',String(on));});
  $('roundsVal').textContent=settings.rounds;
  $('tAuto').checked=settings.autoFlow;$('tNotify').checked=settings.notify;$('tZen').checked=settings.zen;$('tEco').checked=settings.eco;$('tBatt').checked=settings.batt;$('tHeads').checked=settings.heads;$('tVib').checked=settings.vib;applyEco();
  document.querySelectorAll('#dimSeg button').forEach(b=>b.classList.toggle('on',+b.dataset.dim===settings.dim));
  document.querySelectorAll('#floorSeg button').forEach(b=>b.classList.toggle('on',+b.dataset.floor===settings.floor));
  document.querySelectorAll('.swatch').forEach(s=>s.classList.toggle('on',s.dataset.pal===settings.palette));
  $('palName').textContent=PALETTES[settings.palette].name;
  applyAtmo();
}

export function initSettingsPanel(){
  function bindDuration(id,out,key,unit){
    $(id).addEventListener('input',e=>{
      settings[key]=+e.target.value;$(out).textContent=settings[key]+unit;setSliderFill(e.target);
      const matches=(key==='focus'&&state.phase==='focus')||(key==='short'&&state.phase==='short')||(key==='long'&&state.phase==='long');
      if(matches&&state.status==='idle'){state.total=settings[key]*60000;refreshControls();}
      else if(matches&&(state.status==='running'||state.status==='paused'))toastAppliedNext();
      saveSoon();
    });
  }
  bindDuration('rFocus','oFocus','focus',' min');
  bindDuration('rShort','oShort','short',' min');
  bindDuration('rLong','oLong','long',' min');
  /* hourglass designs */
  function pickDesign(k){
    setDesign(k);grains.length=0;splashes.length=0;
    syncSettingsUI();saveSoon();toast(DESIGNS[k].name+'.');
  }
  DES_KEYS.forEach(k=>{
    const d=DESIGNS[k],b=document.createElement('button');
    b.className='design-btn';b.dataset.des=k;b.title=d.name;
    b.setAttribute('role','radio');b.setAttribute('aria-label','Hourglass design: '+d.name);
    const c=document.createElement('canvas');c.width=68;c.height=84;
    const x=c.getContext('2d'),g=makeGeometry(d.ctrl),sc=.18,fs=(Math.max(...d.ctrl.map(q=>q[1]))+24)/144;
    x.translate(34,42);x.scale(sc,sc);
    x.fillStyle='#c9a562';
    if(d.frame==='pillars'){x.fillRect(-158*fs,-192,14*fs,384);x.fillRect(144*fs,-192,14*fs,384);}
    else if(d.frame==='rods'){x.fillRect(-152*fs,-192,6*fs,384);x.fillRect(147*fs,-192,6*fs,384);}
    x.fillStyle='#e8c987';x.fillRect(-172*fs,-218,344*fs,28);x.fillRect(-172*fs,190,344*fs,28);
    x.fillStyle='rgba(255,179,71,.4)';x.fill(g.glassPath);
    x.strokeStyle='#f2ead9';x.lineWidth=1.6/sc;x.stroke(g.glassPath);
    b.appendChild(c);b.appendChild(document.createTextNode(d.short));
    b.addEventListener('click',()=>pickDesign(k));
    $('designs').appendChild(b);
  });
  function changeRounds(d){
    settings.rounds=clamp(settings.rounds+d,2,6);
    state.cycle=Math.min(state.cycle,settings.rounds);
    $('roundsVal').textContent=settings.rounds;renderPips();refreshControls();saveSoon();
  }
  $('roundMinus').addEventListener('click',()=>changeRounds(-1));
  $('roundPlus').addEventListener('click',()=>changeRounds(1));

  /* swatches */
  PAL_KEYS.forEach(k=>{
    const p=PALETTES[k],b=document.createElement('button');
    b.className='swatch';b.dataset.pal=k;b.title=p.name;b.setAttribute('aria-label','Focus grain: '+p.name);
    b.style.background=`radial-gradient(circle at 32% 28%,${p.light},${p.mid} 55%,${p.deep})`;
    b.addEventListener('click',()=>{
      settings.palette=k;syncSettingsUI();
      applyPhaseTheme();
      saveSoon();
    });
    $('swatches').insertBefore(b,$('palName'));
  });
  $('shuffleBtn').addEventListener('click',()=>{
    const others=PAL_KEYS.filter(k=>k!==settings.palette);
    settings.palette=others[Math.floor(Math.random()*others.length)];
    const atms=['midnight','dusk','abyss'].filter(a=>a!==settings.atmo);
    settings.atmo=atms[Math.floor(Math.random()*atms.length)];
    syncSettingsUI();applyPhaseTheme();saveSoon();
    toast('Grain shuffled — '+PALETTES[settings.palette].name+'.');
  });
  document.querySelectorAll('#atmoSeg button').forEach(b=>b.addEventListener('click',()=>{
    settings.atmo=b.dataset.atmo;applyAtmo();saveSoon();
  }));
  $('tAuto').addEventListener('change',e=>{settings.autoFlow=e.target.checked;saveSoon();
    toast(settings.autoFlow?'Auto-flow on — chunks pour themselves.':'Auto-flow off — you flip when ready.');});
  $('tNotify').addEventListener('change',async e=>{
    if(!e.target.checked){settings.notify=false;saveSoon();return;}
    if(!('Notification'in window)){e.target.checked=false;toast('This browser has no desk notifications.');return;}
    if(Notification.permission==='granted'){settings.notify=true;toast('Desk notifications on.');}
    else if(Notification.permission==='denied'){e.target.checked=false;toast('Notifications are blocked in browser settings.');}
    else{
      try{const perm=await Notification.requestPermission();
        if(perm==='granted'){settings.notify=true;toast('Desk notifications on.');}
        else{e.target.checked=false;toast('Notifications stayed off.');}
      }catch(err){e.target.checked=false;}
    }
    saveSoon();
  });
  $('restoreBtn').addEventListener('click',()=>{
    resetSettings();
    setDesign(settings.design);grains.length=0;splashes.length=0;
    state.cycle=Math.min(state.cycle,settings.rounds);
    syncSettingsUI();applyPhaseTheme();
    if(state.status==='idle'){state.total=PHASES[state.phase].dur();}
    renderPips();refreshControls();saveAll();
    toast('The bench is back to its defaults.');
  });
}
