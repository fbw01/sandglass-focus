// Injects the component markup into index.html.
// Must be the FIRST import in main.js so the DOM exists before other modules look it up.
import { headerHTML } from './header.js';
import { stageHTML } from './stage.js';
import { settingsHTML } from './settings-card.js';
import { ledgerHTML } from './ledger-card.js';
import { overlaysHTML } from './overlays.js';

document.getElementById('app').insertAdjacentHTML('beforeend',
  headerHTML +
  `<main>${stageHTML}<aside class="rail" id="rail">${settingsHTML}${ledgerHTML}</aside></main>`);
document.body.insertAdjacentHTML('beforeend', overlaysHTML);
