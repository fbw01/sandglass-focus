// Battery saver mode and low-battery alerts.
import { $ } from '../core/utils.js';
import { settings, rt } from '../core/state.js';
import { saveSoon } from '../core/persistence.js';
import { fit } from '../render/canvas.js';

export function eco(){return settings.eco||rt.lowBatt;}
export function applyEco(){
  document.body.classList.toggle('eco',eco());
  const cap=(rt.zen&&eco())?1.25:2;
  if(cap!==rt.dprCap){rt.dprCap=cap;fit();}
}
let battery=null,warned30=false,warned25=false;
function batteryAlert(pct,urgent){
  const msg='Battery at '+pct+'% — '+(urgent?'plug in now.':'time to find a charger.');
  const el=$('battAlert');el.textContent=msg;el.classList.add('show');
  clearTimeout(rt.battTimer);rt.battTimer=setTimeout(()=>el.classList.remove('show'),15000);
  if(rt.zen)rt.lastTouch=Date.now(); /* light the screen so you see it */
  try{if('Notification'in window&&Notification.permission==='granted')new Notification('Battery low',{body:msg,tag:'sandglass-battery',silent:true});}catch(e){}
}
function onBattery(){
  if(!battery)return;
  const pct=Math.round(battery.level*100);
  const low=!battery.charging&&pct<30;
  if(low!==rt.lowBatt){rt.lowBatt=low;applyEco();}
  if(battery.charging||pct>=35){warned30=warned25=false;return;}
  if(!settings.batt)return;
  if(pct<25&&!warned25){warned25=warned30=true;batteryAlert(pct,true);}
  else if(pct<30&&!warned30){warned30=true;batteryAlert(pct,false);}
}

export function initBattery(){
  $('battAlert').addEventListener('click',()=>$('battAlert').classList.remove('show'));
  if(navigator.getBattery){
    navigator.getBattery().then(b=>{
      battery=b;
      b.addEventListener('levelchange',onBattery);b.addEventListener('chargingchange',onBattery);
      onBattery();
    }).catch(()=>{});
  }else{$('tBatt').disabled=true;$('battHint').textContent='not available in this browser (works in Chrome/Edge)';}
  $('tEco').addEventListener('change',e=>{settings.eco=e.target.checked;applyEco();saveSoon();});
  $('tBatt').addEventListener('change',e=>{settings.batt=e.target.checked;if(e.target.checked){warned30=warned25=false;onBattery();}saveSoon();});
}
