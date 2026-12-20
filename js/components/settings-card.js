// settings-card markup
export const settingsHTML = `
      <section class="card">
        <h2>The Tuning Bench</h2>
        <p class="card-sub">every dial applies live</p>

        <div class="group-label">Chunk lengths</div>
        <div class="slider-row">
          <div class="slider-head"><label for="rFocus">Deep focus</label><output id="oFocus">25 min</output></div>
          <input type="range" id="rFocus" min="5" max="90" step="5" value="25">
        </div>
        <div class="slider-row">
          <div class="slider-head"><label for="rShort">Short breather</label><output id="oShort">5 min</output></div>
          <input type="range" id="rShort" min="1" max="15" step="1" value="5">
        </div>
        <div class="slider-row">
          <div class="slider-head"><label for="rLong">Long rest</label><output id="oLong">15 min</output></div>
          <input type="range" id="rLong" min="10" max="45" step="5" value="15">
        </div>
        <div class="stepper-row">
          <label id="roundsLbl">Chunks per cycle</label>
          <div class="stepper" role="group" aria-labelledby="roundsLbl">
            <button id="roundMinus" aria-label="Fewer chunks per cycle">−</button>
            <output id="roundsVal">4</output>
            <button id="roundPlus" aria-label="More chunks per cycle">+</button>
          </div>
        </div>

        <div class="group-label">Glass, grain &amp; light</div>
        <div class="swatch-row" id="swatches">
          <span class="pal-name" id="palName">Molten Amber</span>
          <button class="icon-btn mini-btn" id="shuffleBtn" title="Shuffle grain & atmosphere" aria-label="Shuffle grain and atmosphere">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.4" fill="currentColor" stroke="none"/></svg>
          </button>
        </div>
        <div class="slider-head" style="margin-bottom:6px"><label id="desLbl">Hourglass design</label></div>
        <div class="designs" id="designs" role="radiogroup" aria-labelledby="desLbl"></div>
        <div class="slider-head" style="margin-bottom:6px"><label>Atmosphere</label></div>
        <div class="seg" id="atmoSeg">
          <button data-atmo="midnight" class="on">Midnight</button>
          <button data-atmo="dusk">Dusk</button>
          <button data-atmo="abyss">Abyss</button>
        </div>

        <div class="group-label">Behaviour</div>
        <label class="switch-row">
          <span class="sw-txt"><b>Auto-flow</b><small>pour the next chunk automatically</small></span>
          <input type="checkbox" id="tAuto" checked><span class="knob"></span>
        </label>
        <label class="switch-row">
          <span class="sw-txt"><b>Desk notifications</b><small>chime the desktop when sand settles</small></span>
          <input type="checkbox" id="tNotify"><span class="knob"></span>
        </label>
        <label class="switch-row">
          <span class="sw-txt"><b>Focus view</b><small>full-screen hourglass when you begin</small></span>
          <input type="checkbox" id="tZen" checked><span class="knob"></span>
        </label>
        <div class="slider-head" style="margin:8px 0 6px"><label id="floorLbl">Dim the screen to</label></div>
        <div class="seg" id="floorSeg" role="radiogroup" aria-labelledby="floorLbl">
          <button data-floor="0">Bright</button><button data-floor="0.5" class="on">Dim</button><button data-floor="0.75">Dimmer</button><button data-floor="1">Black</button>
        </div>
        <div class="slider-head" style="margin:8px 0 6px"><label id="dimLbl">Dimming takes</label></div>
        <div class="seg" id="dimSeg" role="radiogroup" aria-labelledby="dimLbl">
          <button data-dim="0">Off</button><button data-dim="30">30s</button><button data-dim="60" class="on">1m</button><button data-dim="180">3m</button><button data-dim="600">10m</button>
        </div>
        <label class="switch-row">
          <span class="sw-txt"><b>Battery saver</b><small>30 fps, still decor, lighter canvas</small></span>
          <input type="checkbox" id="tEco" checked><span class="knob"></span>
        </label>
        <label class="switch-row">
          <span class="sw-txt"><b>Battery alerts</b><small id="battHint">at 30% and 25% when unplugged</small></span>
          <input type="checkbox" id="tBatt" checked><span class="knob"></span>
        </label>
        <label class="switch-row">
          <span class="sw-txt"><b>Heads-up cues</b><small>screen pulse + reveal at halfway and 10% left</small></span>
          <input type="checkbox" id="tHeads" checked><span class="knob"></span>
        </label>
        <label class="switch-row">
          <span class="sw-txt"><b>Vibration cues</b><small id="vibHint">halfway · 10% left · chunk changes</small></span>
          <input type="checkbox" id="tVib" checked><span class="knob"></span>
        </label>
        <button class="ghost-btn" id="restoreBtn">Restore defaults</button>
      </section>
`;
