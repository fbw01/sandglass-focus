// header markup
export const headerHTML = `
  <header class="topbar">
    <div class="brand">
      <svg width="26" height="32" viewBox="0 0 26 32" fill="none" aria-hidden="true">
        <rect x="2" y="1" width="22" height="4" rx="2" fill="#e8c987"/>
        <rect x="2" y="27" width="22" height="4" rx="2" fill="#e8c987"/>
        <path d="M5 5 C5 12 11 13 12.6 16 C11 19 5 20 5 27 L21 27 C21 20 15 19 13.4 16 C15 13 21 12 21 5 Z" stroke="#e8c987" stroke-width="1.6" fill="rgba(255,179,71,.12)"/>
        <path d="M8 8 L18 8 L13 14.4 Z" fill="var(--accent,#ff9d2e)"/>
        <path d="M13 18 L18 25 L8 25 Z" fill="var(--accent,#ff9d2e)"/>
      </svg>
      <div><h1>SANDGLASS</h1><small>a pomodoro instrument</small></div>
    </div>
    <div class="phase-chip" id="phaseChip">
      <span class="chip-dot" id="chipDot"></span>
      <span class="chip-txt"><b id="chipName">Deep Focus</b><small id="chipMeta">chunk 1 of 4</small></span>
      <span class="chip-track"><span class="chip-bar" id="chipBar"></span></span>
    </div>
  </header>
`;
