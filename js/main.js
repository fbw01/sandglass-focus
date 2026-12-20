// Sandglass — entry point. Wires the modules together and starts the loop.
import './components/mount.js'; // must stay first: builds the DOM

import { clamp } from './core/utils.js';
import { settings, state, rt } from './core/state.js';
import { saveAll } from './core/persistence.js';
import { advanceClock } from './core/timer.js';
import { restoreRun } from './core/restore.js';
import { fit } from './render/canvas.js';
import { draw } from './render/scene.js';
import { bursts, rings } from './render/particles.js';
import { initWakeLock } from './features/wake-lock.js';
import { initVibration } from './features/vibration.js';
import { initCues, cueCheck } from './features/cues.js';
import { initBattery, eco } from './features/battery.js';
import { initZen } from './features/zen.js';
import { applyAtmo, applyPhaseTheme } from './ui/theme.js';
import { refreshControls, renderPips, updateReadout, updateTitle } from './ui/readout.js';
import { drawFavicon } from './ui/favicon.js';
import { renderLedger, initLedger } from './ui/ledger.js';
import { syncSettingsUI, initSettingsPanel } from './ui/settings-panel.js';
import { initControls } from './ui/controls.js';
import { ZEN_IDLE } from './core/config.js';
import { $ } from './core/utils.js';

/* bind the UI */
initSettingsPanel();
initZen();
initVibration();
initCues();
initBattery();
initControls();
initLedger();
initWakeLock();
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveAll();else advanceClock(Date.now());});

/* restore an in-flight pour, then boot */
restoreRun();

applyAtmo();applyPhaseTheme();syncSettingsUI();
renderPips();renderLedger();refreshControls();fit();drawFavicon();

let lastFav=Date.now();
setInterval(()=>{
  const n=Date.now();
  advanceClock(n);updateTitle(n);
  if(n-lastFav>3000){lastFav=n;drawFavicon();}
},500);

let lastPaint=0,lastRO=0;
function loop(){
  const now=Date.now();
  advanceClock(now);cueCheck(now);
  const calm=(state.status==='idle'||state.status==='paused')&&!state.flip&&!state.refill&&!rt.hover&&!bursts.length&&!rings.length;
  if(rt.zen){
    const idle=now-rt.lastTouch,span=settings.dim*1000;
    const q=span>0?Math.round(clamp((idle-ZEN_IDLE)/span,0,1)*settings.floor*1000)/1000:0;
    if(q!==rt.dimLevel){rt.dimLevel=q;$('dimmer').style.opacity=q;}
    rt.zenDark=q>=.999;
    const hide=idle>ZEN_IDLE;if(hide!==rt.zenHidden){rt.zenHidden=hide;$('zenUi').classList.toggle('hide',hide);}
  }
  let gap=calm?33:15;
  if(eco()){
    gap=rt.zen?(rt.dimLevel>.45?90:rt.dimLevel>.05?66:30):(calm?60:30);
    if(rt.lowBatt)gap=Math.max(gap,60);
  }
  if(!rt.zenDark&&now-lastPaint>=gap){lastPaint=now;draw(now);}
  if(!rt.zen||now-lastRO>=1000){lastRO=now;updateReadout(now);}
  if(rt.zenDark)setTimeout(loop,200);else requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
