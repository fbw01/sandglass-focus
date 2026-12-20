// Announcer (aria-live), toasts and the top banner.
import { $ } from '../core/utils.js';
import { rt } from '../core/state.js';

export function announce(msg){$('announcer').textContent=msg;}
export function showBanner(msg,ms){
  const el=$('battAlert');el.textContent=msg;el.classList.add('show');
  clearTimeout(rt.battTimer);rt.battTimer=setTimeout(()=>el.classList.remove('show'),ms||10000);
}
export function toast(msg,action){
  const box=$('toasts');
  while(box.children.length>=3)box.removeChild(box.firstChild);
  const t=document.createElement('div');t.className='toast';
  const span=document.createElement('span');span.textContent=msg;t.appendChild(span);
  let killed=false;
  const kill=()=>{if(killed)return;killed=true;t.classList.add('out');setTimeout(()=>t.remove(),300);};
  if(action){const b=document.createElement('button');b.textContent=action.label;
    b.addEventListener('click',()=>{action.fn();kill();});t.appendChild(b);}
  box.appendChild(t);setTimeout(kill,action?6000:4200);
  announce(msg);
}
let applyToastAt=0;
export function toastAppliedNext(){
  const n=Date.now();if(n-applyToastAt<2600)return;applyToastAt=n;
  toast('Saved — new length takes effect at the next flip.');
}
