// Restores an in-flight pour after a reload.
import { LS, todayStr } from './utils.js';
import { state, rt } from './state.js';
import { PHASES } from './phases.js';
import { advanceClock } from './timer.js';
import { toast } from '../ui/feedback.js';

export function restoreRun(){
  const r=LS.get('sandglass.run.v1');
  if(!r||r.date!==todayStr()||!PHASES[r.phase])return;
  state.phase=r.phase;state.total=r.total||PHASES[r.phase].dur();
  if(r.status==='running'&&r.endAt){
    state.status='running';state.endAt=r.endAt;
    if(r.endAt<=Date.now()){
      const before=rt.ledger.length;advanceClock(Date.now());
      const gained=rt.ledger.length-before;
      if(gained>0)setTimeout(()=>toast(`While you were away: ${gained} chunk${gained>1?'s':''} settled.`),600);
    }else setTimeout(()=>toast('Resumed mid-pour — the sand never stopped.'),600);
  }else if(r.status==='paused'&&r.pausedLeft>0){
    state.status='paused';state.pausedLeft=Math.min(r.pausedLeft,state.total);
  }
}
