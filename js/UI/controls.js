// Focus task input, transport buttons, pointer tilt and keyboard shortcuts.
import { $, LS } from '../core/utils.js';
import { rt } from '../core/state.js';
import { mainAction, refill, skip } from '../core/timer.js';
import { wrap } from '../render/canvas.js';

export function initControls(){
  /* focus task */
  const taskEl=$('taskInput');taskEl.value=rt.task;
  taskEl.addEventListener('input',()=>{rt.task=taskEl.value.trim();LS.set('sandglass.task.v1',rt.task);});
  taskEl.addEventListener('keydown',e=>{if(e.key==='Enter')taskEl.blur();});

  /* transport */
  $('mainBtn').addEventListener('click',mainAction);
  wrap.addEventListener('click',()=>{if(!rt.zen)mainAction();});
  $('resetBtn').addEventListener('click',refill);
  $('skipBtn').addEventListener('click',skip);
  wrap.addEventListener('pointermove',e=>{
    const r=wrap.getBoundingClientRect();
    rt.tiltTarget=((e.clientX-r.left)/r.width-.5)*.045;rt.hover=true;
  });
  wrap.addEventListener('pointerleave',()=>{rt.tiltTarget=0;rt.hover=false;});

  /* keyboard */
  window.addEventListener('keydown',e=>{
    if(e.repeat)return;
    if(e.metaKey||e.ctrlKey||e.altKey)return;
    if(e.target.closest('input,select,textarea'))return;
    const k=e.key.toLowerCase();
    if(e.target.closest('button')&&(k===' '||k==='enter'))return;
    if(k===' '){e.preventDefault();mainAction();}
    else if(k==='r')refill();
    else if(k==='s')skip();
  });
}
