// Saves settings, today's ledger and the in-flight run to localStorage.
import { LS, todayStr } from './utils.js';
import { settings, state, rt } from './state.js';
import { PHASES } from './phases.js';

let saveTimer=null;
export function saveAll(){
  LS.set('sandglass.settings.v1',settings);
  const fl=state.status==='flipping'&&state.flip;
  LS.set('sandglass.day.v1',{date:todayStr(),ledger:rt.ledger,cycle:fl&&state.flip.from==='long'?0:state.cycle});
  if(fl){
    const nx=state.flip.next,nd=PHASES[nx].dur(),auto=state.flip.autoRun;
    LS.set('sandglass.run.v1',{date:todayStr(),phase:nx,status:auto?'running':'idle',total:nd,
      endAt:auto?state.flip.t0+state.flip.dur+nd:0,pausedLeft:0});
  }else LS.set('sandglass.run.v1',{date:todayStr(),phase:state.phase,status:state.status,
    total:state.total,endAt:state.endAt,pausedLeft:state.pausedLeft});
}
export function saveSoon(){clearTimeout(saveTimer);saveTimer=setTimeout(saveAll,300);}
window.addEventListener('beforeunload',saveAll);
