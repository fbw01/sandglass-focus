// ledger-card markup
export const ledgerHTML = `
      <section class="card">
        <h2>Today’s Ledger</h2>
        <p class="card-sub">settled chunks · kept on this desk</p>
        <div class="stats">
          <div class="stat"><b id="statChunks">0</b><small>chunks</small></div>
          <div class="stat"><b id="statMins">0</b><small>focus min</small></div>
        </div>
        <ul class="ledger-list" id="ledgerList"></ul>
        <div class="ledger-empty" id="ledgerEmpty">
          <svg width="30" height="38" viewBox="0 0 26 32" fill="none" stroke="#e8c987" stroke-width="1.5"><rect x="2" y="1" width="22" height="4" rx="2"/><rect x="2" y="27" width="22" height="4" rx="2"/><path d="M5 5 C5 12 11 13 12.6 16 C11 19 5 20 5 27 L21 27 C21 20 15 19 13.4 16 C15 13 21 12 21 5 Z"/></svg>
          <div>Nothing has settled yet.<br>Begin a pour — finished chunks collect here.</div>
        </div>
        <div class="ledger-actions">
          <button class="icon-btn" id="exportBtn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            Copy ledger
          </button>
          <button class="icon-btn clear" id="clearBtn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>
            Clear
          </button>
        </div>
      </section>
`;
