// Shared mutable state. Everything that used to be a closure variable lives here.
import { clamp, LS, todayStr } from './utils.js';
import { DEFAULTS, PALETTES } from './config.js';

/* settings: mutated in place (never reassigned) so every module sees the same object */
export const settings=Object.assign({},DEFAULTS,LS.get('sandglass.settings.v1')||{});
if(!PALETTES[settings.palette])settings.palette='molten';
settings.flow=55;settings.glow=65;
if(![0,30,60,180,600].includes(settings.dim))settings.dim=60;
if(![0,.5,.75,1].includes(settings.floor))settings.floor=.5;
if(!['midnight','dusk','abyss'].includes(settings.atmo))settings.atmo='midnight';
export function resetSettings(){
  for(const k of Object.keys(settings))delete settings[k];
  Object.assign(settings,DEFAULTS);
}

/* timer state machine */
export const state={phase:'focus',status:'idle',total:settings.focus*60000,endAt:0,pausedLeft:0,cycle:0,flip:null,refill:null};

/* runtime flags + today's data (formerly loose `let`s) */
export const rt={
  zen:false,zenDark:false,zenHidden:false,dimLevel:0,lastTouch:0,fsOn:false,swallowAt:0,
  dprCap:2,lowBatt:false,battTimer:0,cueFlash:null,hover:false,tiltTarget:0,
  ledger:[],task:String(LS.get('sandglass.task.v1')||'').slice(0,60)
};
const day=LS.get('sandglass.day.v1');
if(day&&day.date===todayStr()){rt.ledger=Array.isArray(day.ledger)?day.ledger:[];state.cycle=day.cycle||0;}
state.cycle=clamp(state.cycle,0,settings.rounds);
