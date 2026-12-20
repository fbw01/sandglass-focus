// Static configuration: palettes, defaults, hourglass designs, cue levels.
export const PALETTES={
  molten:{name:'Molten Amber',light:'#ffd98a',mid:'#ffb347',deep:'#c96f1e',glow:'#ff9d2e'},
  ember:{name:'Ember Red',light:'#ffb4a0',mid:'#ff7a52',deep:'#c93a20',glow:'#ff5c33'},
  moss:{name:'Acid Moss',light:'#e2f7a1',mid:'#b8e05a',deep:'#7ca82e',glow:'#a4e34a'},
  sea:{name:'Sea Glass',light:'#b8fff0',mid:'#5fe3c0',deep:'#1e9e82',glow:'#35e0b8'},
  violet:{name:'Violet Hour',light:'#dcc8ff',mid:'#b78bff',deep:'#7a4fd6',glow:'#a06bff'},
  rose:{name:'Rose Quartz',light:'#ffd3e0',mid:'#ff8fb1',deep:'#d14d7c',glow:'#ff6f9c'}
};
export const PAL_KEYS=Object.keys(PALETTES);
export const DEFAULTS={focus:25,short:5,long:15,rounds:4,palette:'molten',design:'classic',zen:true,dim:60,floor:.5,eco:true,batt:true,heads:true,vib:true,flow:55,glow:65,atmo:'midnight',autoFlow:true,notify:false};
export const DESIGNS={
  classic:{name:'Classic Pillars',short:'Classic',frame:'pillars',ctrl:[[0,7],[0.08,24],[0.22,62],[0.42,100],[0.60,120],[0.75,118],[0.88,98],[1,68]]},
  gourd:{name:'Double Gourd',short:'Gourd',frame:'rods',ctrl:[[0,7],[0.07,34],[0.2,86],[0.33,104],[0.45,62],[0.52,46],[0.62,66],[0.78,104],[0.92,96],[1,70]]},
  diamond:{name:'Cut Diamond',short:'Diamond',frame:'none',ctrl:[[0,7],[0.2,44],[0.46,114],[0.5,120],[0.54,114],[0.8,60],[1,26]]},
  onion:{name:'Onion Dome',short:'Dome',frame:'rods',ctrl:[[0,7],[0.1,34],[0.3,88],[0.52,120],[0.72,100],[0.86,60],[0.95,30],[1,16]]},
  needle:{name:'Needle',short:'Needle',frame:'pillars',ctrl:[[0,5],[0.1,16],[0.4,34],[0.7,40],[0.9,30],[1,18]]},
  ziggurat:{name:'Ziggurat',short:'Stepped',frame:'none',ctrl:[[0,7],[0.12,30],[0.16,52],[0.3,52],[0.34,76],[0.5,76],[0.54,100],[0.7,100],[0.74,120],[0.95,120],[1,112]]},
  wave:{name:'Ripple',short:'Ripple',frame:'rods',ctrl:[[0,7],[0.08,26],[0.2,78],[0.3,56],[0.42,98],[0.52,70],[0.64,112],[0.76,88],[0.88,116],[1,96]]},
  flask:{name:'Alchemist Flask',short:'Flask',frame:'pillars',ctrl:[[0,7],[0.35,14],[0.55,22],[0.68,60],[0.8,112],[0.92,122],[1,100]]},
  orbs:{name:'Twin Orbs',short:'Orbs',frame:'rods',ctrl:[[0,7],[0.05,40],[0.15,80],[0.3,108],[0.5,120],[0.7,108],[0.85,80],[0.95,40],[1,16]]}
};
export const DES_KEYS=Object.keys(DESIGNS);
export const LEVELS=[{fr:.5,c:'#ffffff'},{fr:.1,c:'#ff4d5e'}];
export const ZEN_IDLE=4000;
