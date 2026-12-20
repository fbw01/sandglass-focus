// stage markup
export const stageHTML = `
    <section class="stage">
      <button class="glass-btn" id="glassBtn" aria-label="Begin the pour">
        <canvas id="scene"></canvas>
      </button>
      <div class="readout" id="readout">
        <div class="time" id="timeText" role="timer">25:00</div>
        <div class="sub" id="subText"><b>Deep Focus</b> · 25 min — ready when you are</div>
        <input class="task" id="taskInput" type="text" maxlength="60" autocomplete="off" placeholder="What are you working on?" aria-label="Current focus task">
      </div>
      <div class="controls">
        <button class="sq-btn icon-btn" id="resetBtn" title="Refill the glass (R)" aria-label="Refill the glass">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><polyline points="3 4 3 9 8 9"/></svg>
        </button>
        <button class="main-btn" id="mainBtn">
          <span id="mainIcn"><svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20"/></svg></span>
          <span id="mainLbl">Begin the pour</span>
        </button>
        <button class="sq-btn icon-btn" id="skipBtn" title="Flip ahead to the next chunk (S)" aria-label="Flip ahead">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 4 15 12 5 20" fill="currentColor" stroke="none"/><line x1="19" y1="5" x2="19" y2="19"/></svg>
        </button>
      </div>
      <div class="pips-row">
        <div class="pips" id="pips"></div>
        <span class="pip-label" id="pipLabel">cycle to long rest</span>
      </div>
      <div class="hints">
        <span><kbd>space</kbd> pour / hold</span><span><kbd>R</kbd> refill</span>
        <span><kbd>S</kbd> flip ahead</span>
      </div>
    </section>
`;
