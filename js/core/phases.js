import { settings, state } from './state.js';
import { PALETTES } from './config.js';

export const PHASES={
  focus:{name:'Deep Focus',short:'Focus',dur:()=>settings.focus*60000,pal:()=>PALETTES[settings.palette]},
  short:{name:'Short Breather',short:'Breather',dur:()=>settings.short*60000,pal:()=>PALETTES[settings.palette]},
  long:{name:'Long Rest',short:'Rest',dur:()=>settings.long*60000,pal:()=>PALETTES[settings.palette]}
};
export const curPal=()=>PHASES[state.phase].pal();
