// Time readout, phase chip, main button state, cycle pips and tab title.
import { $, fmt } from '../core/utils.js';
import { settings, state, rt } from '../core/state.js';
import { PHASES } from '../core/phases.js';
import { remaining, displayF } from '../core/timer.js';
import { wrap } from '../render/canvas.js';
import { syncWake } from '../features/wake-lock.js';
import { exitZen } from '../features/zen.js';

let lastTimeStr='',lastBar='';
export function updateReadout(now){
  const str=fmt(remaining(now));
  if(str!==lastTimeStr){lastTimeStr=str;$('timeText').textContent=str;}
  const bw=(displayF(now)*100).toFixed(1)+'%';if(bw!==lastBar){lastBar=bw;$('chipBar').style.width=bw;}
}
function statusPhrase(){
  return{idle:'ready when you are',running:'sand is falling',paused:'held in the glass',flipping:'turning the glass…'}[state.status];
}
export function refreshControls(){
  const ph=PHASES[state.phase];
  const shownPhase=state.status==='flipping'?PHASES[state.flip.next]:ph;
  $('chipName').textContent=ph.name;
  $('chipMeta').textContent=state.phase==='focus'
    ?`chunk ${Math.min(state.cycle+1,settings.rounds)} of ${settings.rounds}`
    :(state.phase==='long'?'cycle complete · rest well':`breather · chunk ${Math.min(state.cycle+1,settings.rounds)} next`);
  const mins=Math.round((state.status==='flipping'?shownPhase.dur():state.total)/60000);
  $('subText').innerHTML=`<b>${ph.name}</b> · ${mins} min — ${statusPhrase()}`;
  $('readout').classList.toggle('held',state.status==='paused');
  const labels={idle:['Begin the pour','play'],running:['Hold the sand','pause'],paused:['Let it fall','play'],flipping:['Turning…','play']};
  const[lbl,icn]=labels[state.status];
  $('mainLbl').textContent=lbl;
  $('mainIcn').innerHTML=icn==='pause'
    ?'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1.5"/><rect x="14" y="4" width="5" height="16" rx="1.5"/></svg>'
    :'<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20"/></svg>';
  $('mainBtn').disabled=state.status==='flipping';
  $('skipBtn').disabled=state.status==='flipping';
  $('resetBtn').disabled=state.status==='flipping'||(state.status==='idle'&&!state.refill);
  wrap.setAttribute('aria-label',state.status==='running'?'Hold the sand (pause)':state.status==='paused'?'Let it fall (resume)':'Begin the pour (start)');
  updateTitle(Date.now());syncWake();
  if(rt.zen&&(state.status==='idle'||state.status==='paused'))exitZen();
}
export function renderPips(){
  const box=$('pips');box.innerHTML='';
  for(let i=0;i<settings.rounds;i++){
    const s=document.createElement('span');s.className='pip';
    if(i<state.cycle)s.classList.add('done');
    else if(i===state.cycle&&state.phase==='focus')s.classList.add('now');
    box.appendChild(s);
  }
  $('pipLabel').textContent=state.cycle>=settings.rounds?'long rest earned':'cycle to long rest';
}
export function updateTitle(now){
  const ph=PHASES[state.phase];
  if(state.status==='running')document.title=`▸ ${fmt(remaining(now))} · ${ph.short} — Sandglass`;
  else if(state.status==='paused')document.title=`⏸ ${fmt(remaining(now))} · ${ph.short} — Sandglass`;
  else document.title='Sandglass · ready to pour';
}
