// Palette/atmosphere theming.
import { $ } from '../core/utils.js';
import { settings } from '../core/state.js';
import { curPal } from '../core/phases.js';
import { rebuildPaint } from '../render/canvas.js';

export function applyPhaseTheme(){
  const p=curPal();
  document.body.style.setProperty('--accent',p.glow);
  document.body.style.setProperty('--sand-hi',p.light);
  document.body.style.setProperty('--sand-mid',p.mid);
  $('chipDot').style.background=p.glow;
  $('chipDot').style.boxShadow='0 0 10px '+p.glow;
  rebuildPaint();
}
export function applyAtmo(){
  document.body.dataset.atmo=settings.atmo;
  const bg={midnight:'#0f0c09',dusk:'#150d11',abyss:'#0a0f14'}[settings.atmo];
  $('themeMeta').setAttribute('content',bg);
  document.querySelectorAll('#atmoSeg button').forEach(b=>b.classList.toggle('on',b.dataset.atmo===settings.atmo));
}
