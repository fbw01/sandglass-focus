// Ledger list rendering and its Copy / Clear actions.
import { $, esc, fmtClock } from '../core/utils.js';
import { rt } from '../core/state.js';
import { PHASES } from '../core/phases.js';
import { saveAll } from '../core/persistence.js';
import { toast } from './feedback.js';

export function renderLedger(){
  const list=$('ledgerList');list.innerHTML='';
  const focusEntries=rt.ledger.filter(e=>e.ph==='focus');
  $('statChunks').textContent=focusEntries.length;
  $('statMins').textContent=focusEntries.reduce((a,e)=>a+e.mins,0);
  $('ledgerEmpty').style.display=rt.ledger.length?'none':'block';
  $('exportBtn').disabled=!rt.ledger.length;$('clearBtn').disabled=!rt.ledger.length;
  rt.ledger.slice(0,40).forEach(e=>{
    const li=document.createElement('li');
    const col=PHASES[e.ph]?PHASES[e.ph].pal().glow:'#ffb347';
    li.innerHTML=`<span class="dot" style="background:${col};color:${col}"></span>
      <span class="li-txt"><b>${PHASES[e.ph]?PHASES[e.ph].name:e.ph}${e.task?' · '+esc(e.task):''}</b><small>${fmtClock(e.start)} – ${fmtClock(e.end)}</small></span>
      <em>${e.mins}m</em>`;
    list.appendChild(li);
  });
}

export function initLedger(){
  $('exportBtn').addEventListener('click',()=>{
    const focus=rt.ledger.filter(e=>e.ph==='focus');
    const lines=[`SANDGLASS — ${new Date().toLocaleDateString()}`,''];
    [...rt.ledger].reverse().forEach(e=>lines.push(`${fmtClock(e.start)}–${fmtClock(e.end)}  ·  ${PHASES[e.ph].name}${e.task?' — '+e.task:''}  ·  ${e.mins} min`));
    lines.push('',`Total: ${focus.length} focus chunks · ${focus.reduce((a,e)=>a+e.mins,0)} min banked`);
    const txt=lines.join('\n');
    const done=()=>toast('Ledger copied to the clipboard.');
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done,()=>fallbackCopy(txt,done));
    else fallbackCopy(txt,done);
  });
  function fallbackCopy(txt,done){
    const ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';
    document.body.appendChild(ta);ta.select();
    try{document.execCommand('copy');done();}catch(e){toast('Copy failed — the ledger stays on screen.');}
    ta.remove();
  }
  let clearedStash=null;
  $('clearBtn').addEventListener('click',()=>{
    clearedStash=rt.ledger.slice();rt.ledger=[];renderLedger();saveAll();
    toast('Ledger cleared.',{label:'Undo',fn:()=>{if(clearedStash){rt.ledger=clearedStash;clearedStash=null;renderLedger();saveAll();}}});
  });
}
