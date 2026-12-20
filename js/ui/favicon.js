// Live hourglass favicon.
import { $ } from '../core/utils.js';
import { state } from '../core/state.js';
import { curPal } from '../core/phases.js';
import { displayF } from '../core/timer.js';

const favC=document.createElement('canvas');favC.width=favC.height=64;const fc=favC.getContext('2d');
export function drawFavicon(){
  const now=Date.now(),f=displayF(now),p=curPal();
  fc.clearRect(0,0,64,64);
  fc.fillStyle='#e8c987';fc.fillRect(12,4,40,7);fc.fillRect(12,53,40,7);
  fc.strokeStyle='rgba(232,201,135,.9)';fc.lineWidth=2.5;
  fc.beginPath();fc.moveTo(15,11);fc.lineTo(49,11);fc.lineTo(33,31);fc.closePath();fc.stroke();
  fc.beginPath();fc.moveTo(31,33);fc.lineTo(49,53);fc.lineTo(15,53);fc.closePath();fc.stroke();
  fc.save();fc.beginPath();fc.moveTo(15,11);fc.lineTo(49,11);fc.lineTo(32,30);fc.closePath();fc.clip();
  fc.fillStyle=p.mid;fc.fillRect(10,30-19*f,44,20*f+1);fc.restore();
  fc.save();fc.beginPath();fc.moveTo(32,34);fc.lineTo(49,53);fc.lineTo(15,53);fc.closePath();fc.clip();
  fc.fillStyle=p.mid;fc.fillRect(10,53-19*(1-f),44,20*(1-f)+1);fc.restore();
  if(state.status==='running'){fc.fillStyle=p.light;fc.fillRect(31,30,2,14);}
  try{$('fav').href=favC.toDataURL('image/png');}catch(e){}
}
