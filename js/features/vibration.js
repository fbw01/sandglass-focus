// Vibration patterns for cues and phase changes.
import { $ } from '../core/utils.js';
import { settings } from '../core/state.js';
import { saveSoon } from '../core/persistence.js';

export const VIB={
  half:[150],                              /* halfway: one tap */
  ten:[150,120,150],                       /* 10% left: double tap */
  toBreak:[600,200,600],                   /* focus -> break: two long buzzes */
  toFocus:[200,100,200,100,200,100,700]    /* break -> focus: three taps + one long */
};
export function buzz(pat){
  if(!settings.vib)return;
  try{if(navigator.vibrate)navigator.vibrate(pat);}catch(e){}
}

export function initVibration(){
  if(!navigator.vibrate){$('tVib').disabled=true;$('vibHint').textContent='not supported on this device';}
  $('tVib').addEventListener('change',e=>{settings.vib=e.target.checked;saveSoon();if(e.target.checked)buzz([100]);});
}
