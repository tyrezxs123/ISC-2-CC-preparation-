/* ISC2 CC Interactive Study Hub — Real CAT Exam Simulator & Study App (Offline / file:// Safe) */
(function () {
  'use strict';

  const DATA = window.ISC2Data;
  const DIAGRAMS = window.ISC2Diagrams;
  const QUESTIONS = window.ISC2Questions;

  const DOMAIN_TARGETS = { d1: 0.24, d2: 0.173, d3: 0.20, d4: 0.213, d5: 0.173 };
  const DIFF_TO_B = { 1: -1.0, 2: 0.0, 3: 1.0 };

  const STORAGE_KEY = 'isc2_cc_hub_v1';
  const defaultState = {
    theme: 'dark',
    studiedTopics: {},
    masteredCards: {},
    bestScore: null,
    lastExamMeta: null
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return Object.assign({}, defaultState);
      return Object.assign({}, defaultState, JSON.parse(raw));
    } catch (e) {
      return Object.assign({}, defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { /* Ignore private-mode storage limits */ }
  }

  let state = loadState();
  let currentView = 'overview';

  let cmpDomainFilter = 'all';
  let cmpTextFilter = '';

  let fcFilter = 'all';
  let fcDeck = [];
  let fcIndex = 0;
  let fcFlipped = false;

  // Exam simulator state
  // stage: 'nda' | 'active' | 'results'
  let exam = null;

  const mainContent = document.getElementById('mainContent');
  const sidebar = document.getElementById('sidebar');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getDomainMeta(id) {
    return DATA.domains.find(d => d.id === id) || { number: '?', title: id, shortTitle: id, color: '#64748b', weight: '' };
  }

  function totalTopicCount() {
    return DATA.domains.reduce((sum, d) => sum + d.topics.length, 0);
  }

  function updateSidebarStats() {
    const totalT = totalTopicCount();
    const doneT = Object.keys(state.studiedTopics).filter(k => state.studiedTopics[k]).length;
    document.getElementById('sidebarTopicStat').textContent = `${doneT} / ${totalT}`;
    document.getElementById('sidebarTopicBar').style.width = `${totalT ? Math.round((doneT / totalT) * 100) : 0}%`;

    const totalC = DATA.flashcards.length;
    const doneC = Object.keys(state.masteredCards).filter(k => state.masteredCards[k]).length;
    document.getElementById('sidebarCardStat').textContent = `${doneC} / ${totalC}`;
    document.getElementById('sidebarCardBar').style.width = `${totalC ? Math.round((doneC / totalC) * 100) : 0}%`;

    document.getElementById('sidebarBestScore').textContent = state.bestScore !== null ? `${state.bestScore} / 1000` : '—';
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const icon = document.getElementById('themeIcon');
    const lbl = document.getElementById('themeLabel');
    if (state.theme === 'dark') {
      icon.textContent = '☀️';
      lbl.textContent = 'Light';
    } else {
      icon.textContent = '🌙';
      lbl.textContent = 'Dark';
    }
  }

  function setExamFullscreen(enabled) {
    document.body.classList.toggle('exam-fullscreen', !!enabled);
  }

  function stopExamTimer() {
    if (exam && exam.intervalId) {
      clearInterval(exam.intervalId);
      exam.intervalId = null;
    }
  }

  function navigate(viewId, scrollTargetId) {
    if (viewId !== 'exam') {
      setExamFullscreen(false);
      if (exam && exam.intervalId && exam.stage === 'active') stopExamTimer();
    }
    currentView = viewId;
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewId);
    });
    sidebar.classList.remove('open');
    sidebarBackdrop.classList.remove('open');

    renderCurrentView();
    if (scrollTargetId) {
      setTimeout(() => {
        const el = document.getElementById(scrollTargetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function openDiagramModal(diagramId) {
    const diag = DIAGRAMS[diagramId];
    if (!diag) return;
    document.getElementById('modalTitle').textContent = diag.title;
    document.getElementById('modalBody').innerHTML = diag.svg;
    document.getElementById('diagramModal').hidden = false;
  }

  function closeDiagramModal() {
    document.getElementById('diagramModal').hidden = true;
    document.getElementById('modalBody').innerHTML = '';
  }

  function renderDiagramCard(diagramId, caption) {
    const diag = DIAGRAMS[diagramId];
    if (!diag) return '';
    return `
      <div class="diagram-card">
        <div class="diagram-header">
          <div class="diagram-title">📊 ${esc(diag.title)}</div>
          <button class="btn-subtle" data-expand-diagram="${esc(diagramId)}">⤢ Expand Diagram</button>
        </div>
        <div class="diagram-stage">${diag.svg}</div>
        ${caption ? `<p class="diagram-caption">${esc(caption)}</p>` : ''}
      </div>
    `;
  }

  function renderComparisonCard(cmp, domainMeta) {
    return `
      <div class="comparison-card" id="${esc(cmp.id)}">
        <div class="comparison-head">
          <h3>${esc(cmp.title)}</h3>
          ${domainMeta ? `<span class="domain-chip" style="background:${domainMeta.color}">D${domainMeta.number} · ${esc(domainMeta.shortTitle)}</span>` : ''}
        </div>
        <div class="table-scroll">
          <table class="cmp-table">
            <thead><tr>${cmp.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
            <tbody>${cmp.rows.map(r => `<tr>${r.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
        ${cmp.takeaway ? `<div class="cmp-takeaway"><strong>Exam Takeaway:</strong> ${esc(cmp.takeaway)}</div>` : ''}
      </div>
    `;
  }

  /* ===== VIEW: OVERVIEW ===== */
  function renderOverview() {
    const ov = DATA.overview;
    const lc = ov.legacyComparison;
    mainContent.innerHTML = `
      <div class="hero-banner">
        <div>
          <span class="hero-eyebrow">Exam Ready Guide · Offline Interactive Hub</span>
          <h1>ISC2 Certified in Cybersecurity (CC)</h1>
          <p>${esc(ov.subtitle)}. Complete notes, side-by-side comparisons, custom SVG diagrams, 35 flashcards, and a full <strong>${QUESTIONS.length}-question Real CAT Exam Simulator</strong> (100–125 adaptive, 2-hour timer, Pearson VUE mode).</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn-primary" data-nav="exam">Launch Real Mock Exam (${QUESTIONS.length} Qs)</button>
          <button class="btn-secondary" data-nav="comparisons">All Comparisons</button>
        </div>
      </div>

      <div class="spec-grid">
        ${ov.specs.map(s => `
          <div class="spec-card">
            <div class="spec-label">${esc(s.label)}</div>
            <div class="spec-value">${esc(s.value)}</div>
            <div class="spec-note">${esc(s.note)}</div>
          </div>
        `).join('')}
      </div>

      ${renderDiagramCard('examBlueprint', 'Current Sept 1, 2026 domain weights (total 99.9% due to rounding) and Computerized Adaptive Testing (CAT) progression rules.')}

      <div class="section-title">
        <h2>The ISC2 Exam Mindset</h2>
        <span>4 golden rules to avoid trap distractors</span>
      </div>
      <div class="mindset-grid">
        ${ov.mindset.map(m => `
          <div class="mindset-card">
            <h3>${esc(m.title)}</h3>
            <p>${esc(m.body)}</p>
          </div>
        `).join('')}
      </div>

      <div class="section-title">
        <h2>Jump Into a Study Domain</h2>
        <span>Click any domain to read notes, diagrams &amp; comparisons</span>
      </div>
      <div class="spec-grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
        ${DATA.domains.map(d => {
          const done = d.topics.filter(t => state.studiedTopics[t.id]).length;
          const qCount = QUESTIONS.filter(q => q.domain === d.id).length;
          return `
            <button class="spec-card" style="text-align:left;cursor:pointer;border-top:4px solid ${d.color}" data-nav="${d.id}">
              <div class="spec-label" style="color:${d.color};font-weight:700">Domain ${d.number} · ${esc(d.weight)}</div>
              <div style="font-size:15.5px;font-weight:700;margin:6px 0">${esc(d.shortTitle)}</div>
              <div class="spec-note">${done}/${d.topics.length} topics · ${d.comparisons.length} tables · ${qCount} Qs</div>
            </button>
          `;
        }).join('')}
      </div>

      <div class="section-title">
        <h2>Sept 1, 2026 Refresh vs. Legacy Outline</h2>
        <span>So older study videos don't confuse you</span>
      </div>
      <div class="comparison-card">
        <div class="table-scroll">
          <table class="cmp-table">
            <thead><tr>${lc.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
            <tbody>${lc.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
        <div class="cmp-takeaway">${esc(lc.note)}</div>
      </div>

      <div class="section-title">
        <h2>Exam Day Quick Checklist</h2>
        <span>Pearson VUE logistics</span>
      </div>
      <div class="checklist-card">
        <ul class="checklist-list">
          ${ov.examDayChecklist.map(item => `<li>${esc(item)}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  /* ===== VIEW: DOMAIN STUDY ===== */
  function renderDomain(domainId) {
    const d = DATA.domains.find(x => x.id === domainId);
    if (!d) return renderOverview();

    const extraDiag = d.id === 'd4'
      ? renderDiagramCard('cloudSharedResp', 'Cloud Shared Responsibility Model across On-Premises, IaaS, PaaS, and SaaS. You ALWAYS own your data & user access.')
      : d.id === 'd5'
        ? renderDiagramCard('cryptoFlows', 'Visual flow comparing Symmetric encryption, Asymmetric encryption, Hashing (one-way), and Digital Signatures.')
        : '';

    const studiedCount = d.topics.filter(t => state.studiedTopics[t.id]).length;
    const dIdx = DATA.domains.findIndex(x => x.id === d.id);
    const nextDomain = DATA.domains[dIdx + 1];
    const qCount = QUESTIONS.filter(q => q.domain === d.id).length;

    mainContent.innerHTML = `
      <div class="hero-banner" style="border-left:5px solid ${d.color}">
        <div>
          <span class="hero-eyebrow" style="color:${d.color};background:var(--bg-card)">Domain ${d.number} · Official Weight: ${esc(d.weight)}</span>
          <h1>${esc(d.title)}</h1>
          <p>${esc(d.summary)}</p>
        </div>
        <div style="text-align:right">
          <div style="font-size:12px;color:var(--text-secondary)">Domain Progress</div>
          <div style="font-size:22px;font-weight:800">${studiedCount} / ${d.topics.length}</div>
          <div style="font-size:12px;color:var(--text-muted)">topics checked · ${qCount} Qs</div>
        </div>
      </div>

      ${renderDiagramCard(d.diagramId, d.diagramCaption)}
      ${extraDiag}

      <div class="section-title">
        <h2>Structured Study Notes</h2>
        <span>Check off topics as you master them</span>
      </div>
      <div class="topic-list">
        ${d.topics.map(t => {
          const isDone = !!state.studiedTopics[t.id];
          return `
            <article class="topic-card ${isDone ? 'studied' : ''}" id="${esc(t.id)}">
              <div class="topic-header">
                <h3>${esc(t.title)}</h3>
                <label class="check-pill">
                  <input type="checkbox" data-topic-check="${esc(t.id)}" ${isDone ? 'checked' : ''}>
                  <span>${isDone ? 'Studied' : 'Mark Studied'}</span>
                </label>
              </div>
              <ul class="topic-points">
                ${t.keyPoints.map(p => `<li>${esc(p)}</li>`).join('')}
              </ul>
              <div class="callout-row">
                <div class="callout-box callout-example">
                  <span class="callout-label">Real-World Example</span>
                  ${esc(t.example)}
                </div>
                <div class="callout-box callout-trap">
                  <span class="callout-label">Exam Trap to Watch</span>
                  ${esc(t.examTrap)}
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>

      <div class="section-title">
        <h2>Side-by-Side Comparisons (${d.comparisons.length})</h2>
        <span>High-yield confusable concepts for Domain ${d.number}</span>
      </div>
      ${d.comparisons.map(c => renderComparisonCard(c, d)).join('')}

      <div class="exam-actions" style="margin-top:24px">
        <button class="btn-secondary" data-nav="overview">← Back to Overview</button>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn-subtle" data-practice-domain="${d.id}">Quiz Domain ${d.number} (${qCount} Qs)</button>
          ${nextDomain
            ? `<button class="btn-primary" data-nav="${nextDomain.id}">Next: D${nextDomain.number} · ${esc(nextDomain.shortTitle)} →</button>`
            : `<button class="btn-primary" data-nav="exam">Launch Real Mock Exam →</button>`
          }
        </div>
      </div>
    `;
  }

  /* ===== VIEW: ALL COMPARISONS HUB ===== */
  function renderComparisonsHub() {
    const all = [];
    DATA.domains.forEach(d => d.comparisons.forEach(c => all.push({ cmp: c, domain: d })));
    const q = cmpTextFilter.trim().toLowerCase();
    const filtered = all.filter(({ cmp, domain }) => {
      if (cmpDomainFilter !== 'all' && domain.id !== cmpDomainFilter) return false;
      if (!q) return true;
      const blob = [cmp.title, cmp.takeaway || '', ...cmp.headers, ...cmp.rows.flat()].join(' ').toLowerCase();
      return blob.includes(q);
    });

    mainContent.innerHTML = `
      <div class="hero-banner">
        <div>
          <span class="hero-eyebrow">Rapid Cram Sheet · ${all.length} Comparison Tables</span>
          <h1>All Comparisons Hub</h1>
          <p>Every major side-by-side comparison across all 5 ISC2 CC domains in one searchable view—perfect for last-minute review before exam day.</p>
        </div>
      </div>

      <div class="filter-bar">
        <button class="filter-pill ${cmpDomainFilter === 'all' ? 'active' : ''}" data-cmp-domain="all">All Domains (${all.length})</button>
        ${DATA.domains.map(d => `<button class="filter-pill ${cmpDomainFilter === d.id ? 'active' : ''}" data-cmp-domain="${d.id}">D${d.number} · ${esc(d.shortTitle)} (${d.comparisons.length})</button>`).join('')}
        <input type="search" id="cmpFilterInput" value="${esc(cmpTextFilter)}" placeholder="Filter tables (e.g. TLS, hot site, SHA)..." style="margin-left:auto;min-width:220px;padding:7px 12px;border-radius:999px;border:1px solid var(--border);background:var(--bg-input);font-size:13px">
      </div>

      ${filtered.length
        ? filtered.map(({ cmp, domain }) => renderComparisonCard(cmp, domain)).join('')
        : `<div class="spec-card" style="text-align:center;padding:30px">No comparison tables match "${esc(cmpTextFilter)}".</div>`
      }
    `;

    const input = document.getElementById('cmpFilterInput');
    if (input) {
      input.addEventListener('input', e => {
        cmpTextFilter = e.target.value;
        const pos = e.target.selectionStart;
        renderComparisonsHub();
        const nextInput = document.getElementById('cmpFilterInput');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }
  }

  /* ===== VIEW: FLASHCARDS ===== */
  function buildFlashcardDeck() {
    fcDeck = DATA.flashcards.filter(c => fcFilter === 'all' || c.domain === fcFilter);
    if (fcIndex >= fcDeck.length) fcIndex = 0;
  }

  function renderFlashcards() {
    buildFlashcardDeck();
    const card = fcDeck[fcIndex];
    const masteredCount = fcDeck.filter(c => state.masteredCards[c.id]).length;
    const dm = card ? getDomainMeta(card.domain) : null;
    const isMastered = card ? !!state.masteredCards[card.id] : false;

    mainContent.innerHTML = `
      <div class="hero-banner">
        <div>
          <span class="hero-eyebrow">Active Recall · Keyboard Friendly</span>
          <h1>ISC2 CC Flashcards</h1>
          <p>Drill high-yield definitions, ports, frameworks, and exam traps. Click a card or press <kbd>Space</kbd> to flip.</p>
        </div>
        <div style="text-align:right">
          <div style="font-size:12px;color:var(--text-secondary)">Deck Mastery</div>
          <div style="font-size:22px;font-weight:800">${masteredCount} / ${fcDeck.length}</div>
        </div>
      </div>

      <div class="filter-bar" style="justify-content:center">
        <button class="filter-pill ${fcFilter === 'all' ? 'active' : ''}" data-fc-filter="all">All (${DATA.flashcards.length})</button>
        ${DATA.domains.map(d => {
          const n = DATA.flashcards.filter(c => c.domain === d.id).length;
          return `<button class="filter-pill ${fcFilter === d.id ? 'active' : ''}" data-fc-filter="${d.id}">D${d.number} (${n})</button>`;
        }).join('')}
      </div>

      ${card ? `
        <div class="flashcard-stage">
          <div class="progress-row">
            <span>Card ${fcIndex + 1} of ${fcDeck.length}</span>
            <span>${isMastered ? '✅ Mastered' : '🔄 Needs Review'}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${Math.round(((fcIndex + 1) / fcDeck.length) * 100)}%"></div>
          </div>

          <div class="flashcard-scene" id="flashcardScene">
            <div class="flashcard-inner ${fcFlipped ? 'flipped' : ''}" id="flashcardInner">
              <div class="flashcard-face">
                <div class="flashcard-meta">
                  <span style="color:${dm.color}">Domain ${dm.number} · ${esc(dm.shortTitle)}</span>
                  <span>Front · Click to Flip</span>
                </div>
                <div class="flashcard-q">${esc(card.front)}</div>
              </div>
              <div class="flashcard-face flashcard-back">
                <div class="flashcard-meta">
                  <span style="color:${dm.color}">Answer</span>
                  <span>Back · Click to Flip</span>
                </div>
                <div class="flashcard-a">${esc(card.back)}</div>
                ${card.example ? `<div class="flashcard-ex"><strong>Example:</strong> ${esc(card.example)}</div>` : ''}
              </div>
            </div>
          </div>

          <div class="flashcard-controls">
            <button class="btn-secondary" id="fcPrev">← Prev</button>
            <button class="btn-subtle" id="fcFlip">↻ Flip Card</button>
            <button class="${isMastered ? 'btn-secondary' : 'btn-emerald'}" id="fcToggleMaster">${isMastered ? 'Unmark Mastered' : '✓ Mark Mastered'}</button>
            <button class="btn-secondary" id="fcShuffle">⇄ Shuffle</button>
            <button class="btn-primary-sm" id="fcNext">Next →</button>
          </div>
          <div class="kbd-hint">Shortcuts: <kbd>Space</kbd> Flip &nbsp;·&nbsp; <kbd>←</kbd> Previous &nbsp;·&nbsp; <kbd>→</kbd> Next</div>
        </div>
      ` : ''}
    `;

    document.getElementById('flashcardScene')?.addEventListener('click', () => {
      fcFlipped = !fcFlipped;
      document.getElementById('flashcardInner')?.classList.toggle('flipped', fcFlipped);
    });
    document.getElementById('fcFlip')?.addEventListener('click', () => {
      fcFlipped = !fcFlipped;
      document.getElementById('flashcardInner')?.classList.toggle('flipped', fcFlipped);
    });
    document.getElementById('fcPrev')?.addEventListener('click', () => {
      fcFlipped = false;
      fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
      renderFlashcards();
    });
    document.getElementById('fcNext')?.addEventListener('click', () => {
      fcFlipped = false;
      fcIndex = (fcIndex + 1) % fcDeck.length;
      renderFlashcards();
    });
    document.getElementById('fcToggleMaster')?.addEventListener('click', () => {
      state.masteredCards[card.id] = !state.masteredCards[card.id];
      saveState();
      updateSidebarStats();
      renderFlashcards();
    });
    document.getElementById('fcShuffle')?.addEventListener('click', () => {
      for (let i = DATA.flashcards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = DATA.flashcards[i];
        DATA.flashcards[i] = DATA.flashcards[j];
        DATA.flashcards[j] = tmp;
      }
      fcIndex = 0;
      fcFlipped = false;
      renderFlashcards();
    });
  }

  /* ===== EXAM HELPERS & TRUE CAT ENGINE ===== */
  function shuffleArr(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function formatHMS(sec) {
    const s = Math.max(0, sec);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function initAnswerFor(q) {
    if (q.type === 'multi') return [];
    if (q.type === 'match') return {};
    if (q.type === 'order') return q.items.map((_, i) => i);
    if (q.type === 'hotspot') return null;
    return undefined;
  }

  function isCorrect(q, userAns) {
    if (q.type === 'single') return userAns === q.answer;
    if (q.type === 'hotspot') return userAns === q.answer;
    if (q.type === 'multi') {
      if (!Array.isArray(userAns) || userAns.length !== q.answer.length) return false;
      return userAns.slice().sort().join(',') === q.answer.slice().sort().join(',');
    }
    if (q.type === 'match') {
      if (!userAns) return false;
      return q.pairs.every((p, i) => userAns[i] === p.answer);
    }
    if (q.type === 'order') {
      if (!Array.isArray(userAns) || userAns.length !== q.answer.length) return false;
      return userAns.every((val, i) => val === q.answer[i]);
    }
    return false;
  }

  function hasAnswered(q, userAns) {
    if (q.type === 'single') return userAns !== undefined && userAns !== null;
    if (q.type === 'hotspot') return !!userAns;
    if (q.type === 'multi') return Array.isArray(userAns) && userAns.length > 0;
    if (q.type === 'match') return userAns && q.pairs.every((_, i) => !!userAns[i]);
    if (q.type === 'order') return true;
    return false;
  }

  function pickNextCatQuestion(ex) {
    const unused = ex.bank.filter(q => !ex.usedIds.has(q.id));
    if (!unused.length) return null;

    const totalAsked = ex.history.length;
    // Domain most behind its official blueprint target ratio
    const domainsWithUnused = [...new Set(unused.map(q => q.domain))];
    let bestDomain = domainsWithUnused[0];
    let largestDeficit = -Infinity;
    domainsWithUnused.forEach(dom => {
      const askedDom = ex.history.filter(h => h.domain === dom).length;
      const actualRatio = totalAsked === 0 ? 0 : askedDom / totalAsked;
      const deficit = (DOMAIN_TARGETS[dom] || 0.2) - actualRatio;
      if (deficit > largestDeficit) {
        largestDeficit = deficit;
        bestDomain = dom;
      }
    });

    const candidates = unused.filter(q => q.domain === bestDomain);
    let minDist = Infinity;
    let best = [];
    candidates.forEach(q => {
      const b = DIFF_TO_B[q.difficulty || 2] || 0;
      const dist = Math.abs(b - ex.theta);
      if (dist < minDist - 0.001) {
        minDist = dist;
        best = [q];
      } else if (Math.abs(dist - minDist) <= 0.001) {
        best.push(q);
      }
    });
    return best[Math.floor(Math.random() * best.length)];
  }

  function updateCatEstimate(ex, q, ok) {
    const isPretest = ex.pretestIds.has(q.id);
    if (!isPretest) {
      const b = DIFF_TO_B[q.difficulty || 2] || 0;
      const P = 1 / (1 + Math.exp(-1.4 * (ex.theta - b)));
      ex.info += P * (1 - P);
      const step = Math.max(0.18, 1 / (ex.info + 1.5));
      ex.theta = Math.max(-2.6, Math.min(2.6, ex.theta + step * ((ok ? 1 : 0) - P)));
    }
    const scaledAfter = Math.max(100, Math.min(1000, Math.round(700 + ex.theta * 145)));
    ex.history.push({
      qId: q.id,
      domain: q.domain,
      difficulty: q.difficulty || 2,
      correct: ok,
      pretest: isPretest,
      thetaAfter: ex.theta,
      scaledAfter
    });
  }

  function checkCatStopping(ex) {
    const count = ex.history.length;
    if (count >= ex.maxItems) {
      return `Completed maximum exam length (${ex.maxItems} items).`;
    }
    if (ex.mode === 'real-cat' && count >= ex.minItems) {
      const se = 1 / Math.sqrt(ex.info);
      if (ex.theta - 1.45 * se >= 0) {
        return `Adaptive CAT engine stopped early at Question ${count} (95%+ confidence: PASSING standard achieved).`;
      }
      if (ex.theta + 1.45 * se < 0) {
        return `Adaptive CAT engine stopped early at Question ${count} (high confidence: below passing standard).`;
      }
    }
    return null;
  }

  function prepareExamSession(mode, practiceFilter) {
    stopExamTimer();
    const isAdaptive = (mode === 'real-cat' || mode === 'quick-cat');
    const maxItems = mode === 'real-cat' ? 125 : mode === 'quick-cat' ? 25 : 0;
    const minItems = mode === 'real-cat' ? 100 : maxItems;
    const timerSec = mode === 'real-cat' ? 7200 : mode === 'quick-cat' ? 1500 : 0;

    // Seed 20 unscored pretest items evenly across domains for real-cat
    const pretestIds = new Set();
    if (mode === 'real-cat') {
      const perDom = { d1: 5, d2: 3, d3: 4, d4: 5, d5: 3 };
      Object.keys(perDom).forEach(dom => {
        // Avoid marking hotspot/order/match items as pretest only arbitrarily; pick balanced random operational vs pretest
        const domQs = shuffleArr(QUESTIONS.filter(q => q.domain === dom && q.type === 'single'));
        domQs.slice(0, perDom[dom]).forEach(q => pretestIds.add(q.id));
      });
    }

    let pool = [];
    if (!isAdaptive) {
      if (practiceFilter === 'all') pool = QUESTIONS.slice();
      else if (practiceFilter === 'hard') pool = QUESTIONS.filter(q => q.difficulty === 3);
      else if (practiceFilter === 'advanced') pool = QUESTIONS.filter(q => q.type !== 'single');
      else pool = QUESTIONS.filter(q => q.domain === practiceFilter);
    }

    exam = {
      mode,
      stage: isAdaptive ? 'nda' : 'active',
      bank: QUESTIONS.slice(),
      pool,
      usedIds: new Set(),
      pretestIds,
      currentQ: null,
      idx: 0,
      minItems,
      maxItems,
      timerSec,
      initialTimerSec: timerSec,
      startedAt: null,
      elapsedSec: 0,
      intervalId: null,
      theta: 0.0,
      info: 0.5,
      history: [],
      answers: {},
      checked: {},
      struck: {}, // qId -> Set of struck option indices
      scratchpad: '',
      scratchpadOpen: false,
      stopReason: '',
      timedOut: false,
      reviewFilter: 'all',
      reviewDomain: 'all'
    };

    if (!isAdaptive) {
      pool.forEach(q => { exam.answers[q.id] = initAnswerFor(q); });
    }

    setExamFullscreen(isAdaptive);
    navigate('exam');
  }

  function beginTimedExamAfterNDA() {
    if (!exam) return;
    exam.stage = 'active';
    exam.startedAt = Date.now();
    const first = pickNextCatQuestion(exam);
    exam.currentQ = first;
    if (first) {
      exam.usedIds.add(first.id);
      exam.answers[first.id] = initAnswerFor(first);
    }

    exam.intervalId = setInterval(() => {
      if (!exam || exam.stage !== 'active') return stopExamTimer();
      exam.timerSec--;
      exam.elapsedSec++;
      const badge = document.getElementById('vueTimerBadge');
      if (badge) {
        badge.textContent = formatHMS(exam.timerSec);
        badge.classList.toggle('warn', exam.timerSec <= 300);
      }
      if (exam.timerSec <= 0) {
        exam.timedOut = true;
        finishExam('Time expired (00:00). Remaining unanswered items were penalized.');
      }
    }, 1000);

    renderExam();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function computeFinalScaledScore(ex) {
    if (ex.mode === 'real-cat' || ex.mode === 'quick-cat') {
      let scaled = Math.max(100, Math.min(1000, Math.round(700 + ex.theta * 145)));
      if (ex.timedOut && ex.history.length < ex.minItems) {
        const completionRatio = ex.history.length / ex.minItems;
        scaled = Math.round(scaled * completionRatio);
      }
      return Math.max(100, Math.min(1000, scaled));
    }
    const ok = ex.pool.filter(q => isCorrect(q, ex.answers[q.id])).length;
    return ex.pool.length ? Math.round((ok / ex.pool.length) * 1000) : 0;
  }

  function finishExam(reason) {
    stopExamTimer();
    setExamFullscreen(false);
    exam.stage = 'results';
    exam.stopReason = reason || (exam.mode === 'practice' ? 'Practice session completed.' : `Completed ${exam.history.length} items.`);
    const scaled = computeFinalScaledScore(exam);
    if ((exam.mode === 'real-cat' || exam.mode === 'quick-cat') && (state.bestScore === null || scaled > state.bestScore)) {
      state.bestScore = scaled;
      saveState();
      updateSidebarStats();
    }
    renderExam();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderCatTrajectorySvg(history) {
    if (!history.length) return '';
    const W = 860, H = 220, padL = 54, padR = 24, padT = 24, padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const n = history.length;
    const xAt = i => n === 1 ? padL + plotW / 2 : padL + (i / (n - 1)) * plotW;
    const yAt = sc => padT + plotH - ((Math.max(100, Math.min(1000, sc)) - 100) / 900) * plotH;
    const passY = yAt(700);
    const pts = history.map((h, i) => `${xAt(i).toFixed(1)},${yAt(h.scaledAfter).toFixed(1)}`).join(' ');

    return `
      <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Adaptive Score Trajectory">
        <rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="12" fill="var(--svg-surface)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="${padL}" y="18" fill="var(--text-secondary)" font-size="11" font-weight="700" font-family="system-ui">Estimated Scaled Score Trajectory (100–1000) vs. 700 Passing Threshold</text>
        <!-- Grid lines -->
        ${[250, 500, 700, 850, 1000].map(v => `
          <line x1="${padL}" y1="${yAt(v)}" x2="${W - padR}" y2="${yAt(v)}" stroke="${v === 700 ? '#10b981' : 'var(--border)'}" stroke-width="${v === 700 ? '2' : '1'}" stroke-dasharray="${v === 700 ? '6,4' : 'none'}"/>
          <text x="${padL - 8}" y="${yAt(v) + 4}" text-anchor="end" fill="${v === 700 ? '#10b981' : 'var(--text-muted)'}" font-size="10.5" font-weight="${v === 700 ? '800' : '500'}" font-family="system-ui">${v}</text>
        `).join('')}
        <polyline points="${pts}" fill="none" stroke="#06b6d4" stroke-width="2.5" stroke-linejoin="round"/>
        ${history.map((h, i) => `
          <circle cx="${xAt(i).toFixed(1)}" cy="${yAt(h.scaledAfter).toFixed(1)}" r="${n > 45 ? 2.5 : 4}" fill="${h.pretest ? '#64748b' : (h.correct ? '#10b981' : '#f43f5e')}"/>
        `).join('')}
        <text x="${padL}" y="${H - 10}" fill="var(--text-muted)" font-size="10.5" font-family="system-ui">Q1</text>
        <text x="${W - padR}" y="${H - 10}" text-anchor="end" fill="var(--text-muted)" font-size="10.5" font-family="system-ui">Q${n}</text>
        <text x="${W / 2}" y="${H - 10}" text-anchor="middle" fill="var(--text-muted)" font-size="10.5" font-family="system-ui">🟢 Correct (Scored)  ·  🔴 Missed (Scored)  ·  ⚪ Unscored Pretest</text>
      </svg>
    `;
  }

  function renderExam() {
    if (!exam) {
      setExamFullscreen(false);
      const hardCount = QUESTIONS.filter(q => q.difficulty === 3).length;
      const advCount = QUESTIONS.filter(q => q.type !== 'single').length;
      mainContent.innerHTML = `
        <div class="hero-banner">
          <div>
            <span class="hero-eyebrow">${QUESTIONS.length} Unique Questions · 5 Item Types · True CAT Engine</span>
            <h1>ISC2 CC Real Exam Simulator</h1>
            <p>Experience the real Pearson VUE exam environment: full-screen proctored mode, NDA check-in, scratchpad whiteboard, option strikethrough, hidden unscored pretest items, dynamic 100–125 adaptive stopping, and official-style proficiency score report.</p>
          </div>
          ${state.bestScore !== null ? `<div style="text-align:right"><div style="font-size:12px;color:var(--text-secondary)">Best Scaled Score</div><div style="font-size:26px;font-weight:900;color:var(--emerald)">${state.bestScore} / 1000</div></div>` : ''}
        </div>

        <div class="exam-launcher-grid">
          <div class="mode-card mode-card-highlight">
            <span class="hero-eyebrow" style="width:fit-content;margin-bottom:0">Closest to Real Exam</span>
            <h3>Real ISC2 CC Exam (CAT Adaptive)</h3>
            <p>Full Pearson VUE–style proctored simulation built to mirror tomorrow's real exam.</p>
            <ul class="mode-list">
              <li><strong>100–125 adaptive items</strong> (stops early if confident at Q100+)</li>
              <li><strong>2-hour (120 min) countdown timer</strong> + NDA check-in</li>
              <li>Includes <strong>20 hidden unscored pretest items</strong></li>
              <li><strong>Strict No-Backtracking</strong> + Scratchpad + Strikethrough</li>
              <li>All 5 item types: MCQ, Multi, Match, Order &amp; <strong>SVG Hotspots</strong></li>
            </ul>
            <button class="btn-primary" id="startRealCatBtn">Start Real Exam Simulation (2 Hrs)</button>
          </div>

          <div class="mode-card">
            <span class="hero-eyebrow" style="width:fit-content;margin-bottom:0;color:var(--amber);background:var(--amber-soft)">Timed Warm-Up</span>
            <h3>Quick CAT Sprint (25 Qs)</h3>
            <p>Adaptive difficulty + full-screen Pearson VUE chrome in 25 minutes—great for tonight's final warm-up.</p>
            <ul class="mode-list">
              <li><strong>25 adaptive questions</strong> balanced across all 5 domains</li>
              <li><strong>25-minute timer</strong> + strict forward-only mode</li>
              <li>Includes Scratchpad whiteboard &amp; option strikethrough</li>
              <li>Generates adaptive score chart &amp; proficiency report</li>
            </ul>
            <button class="btn-secondary" id="startQuickCatBtn" style="border-color:var(--amber);color:var(--amber)">Launch 25-Min CAT Sprint</button>
          </div>

          <div class="mode-card">
            <span class="hero-eyebrow" style="width:fit-content;margin-bottom:0;color:var(--emerald);background:var(--emerald-soft)">Study &amp; Drill</span>
            <h3>Instant-Feedback Practice Mode</h3>
            <p>Untimed review with immediate answer checking and full explanations on every question.</p>
            <ul class="mode-list">
              <li>Drill all <strong>${QUESTIONS.length} questions</strong> or target weak domains</li>
              <li>Filter specifically by <strong>Hard Scenarios</strong> or <strong>Advanced Types</strong></li>
              <li>Instant explanation showing why distractors are wrong</li>
            </ul>
            <div class="field-row">
              <select id="pracFilter" style="width:100%">
                <option value="all">All Domains (${QUESTIONS.length} Qs)</option>
                <option value="hard">🔥 Hard Scenario Questions Only (${hardCount} Qs)</option>
                <option value="advanced">🧩 Advanced Types: Multi / Match / Order / Hotspot (${advCount} Qs)</option>
                ${DATA.domains.map(d => {
                  const n = QUESTIONS.filter(q => q.domain === d.id).length;
                  return `<option value="${d.id}">D${d.number} · ${esc(d.shortTitle)} (${n} Qs)</option>`;
                }).join('')}
              </select>
            </div>
            <button class="btn-emerald" id="startPracticeBtn">Start Practice Mode</button>
          </div>
        </div>
      `;

      document.getElementById('startRealCatBtn').addEventListener('click', () => prepareExamSession('real-cat'));
      document.getElementById('startQuickCatBtn').addEventListener('click', () => prepareExamSession('quick-cat'));
      document.getElementById('startPracticeBtn').addEventListener('click', () => {
        prepareExamSession('practice', document.getElementById('pracFilter').value);
      });
      return;
    }

    if (exam.stage === 'nda') {
      setExamFullscreen(true);
      const isReal = exam.mode === 'real-cat';
      mainContent.innerHTML = `
        <div class="vue-shell">
          <header class="vue-header">
            <div>
              <div class="vue-header-title">ISC2 Certified in Cybersecurity (CC) — Candidate Check-In</div>
              <div class="vue-header-sub">Simulated Pearson VUE Testing Environment (Offline Practice)</div>
            </div>
            <div class="vue-header-right">
              <button class="vue-tool-btn" id="cancelNdaBtn">Cancel &amp; Return</button>
            </div>
          </header>
          <main class="vue-main">
            <div class="nda-card">
              <span class="hero-eyebrow">${isReal ? 'Full-Length Adaptive Simulation · 100–125 Items · 2 Hours' : 'Quick Adaptive Sprint · 25 Items · 25 Minutes'}</span>
              <h1 style="margin:6px 0 8px;font-size:24px">Exam Instructions &amp; Candidate Agreement</h1>
              <p style="color:var(--text-secondary);margin:0">Please review these instructions before beginning your simulated exam timer:</p>
              <div class="nda-box">
                <p style="margin-top:0"><strong>1. Computerized Adaptive Testing (CAT):</strong> Each question's difficulty adapts dynamically to your performance. Stronger responses serve harder items; missed responses serve easier items. If you answer harder questions, that is a <em>good</em> sign.</p>
                <p><strong>2. Strict Forward-Only Navigation:</strong> Once you click <strong>Next</strong>, your answer is permanently locked. You <strong>cannot</strong> return to, review, or change any previous question.</p>
                <p><strong>3. Length &amp; Hidden Pretest Items:</strong> ${isReal ? 'You will receive between <strong>100 and 125 items</strong> (including 20 unscored pretest items mixed seamlessly in, just like the real ISC2 CC exam). The exam may end at Q100 once the engine is confident of your pass/fail result, or continue to Q125.' : 'You will answer <strong>25 adaptive items</strong> balanced across all 5 domains.'}</p>
                <p><strong>4. Tools Available:</strong> Click <strong>Scratchpad</strong> in the top bar anytime for your digital erasable whiteboard. Use the <strong>✕</strong> button beside multiple-choice options to strike out distractors you want to eliminate.</p>
                <p style="margin-bottom:0"><strong>5. Passing Standard:</strong> Scaled score of <strong>700 out of 1,000</strong>. Pace yourself calmly and never leave an item unanswered.</p>
              </div>
              <label class="nda-check">
                <input type="checkbox" id="ndaAgreeCheck">
                <span>I understand that navigation is forward-only (no going back) and I am ready to start the timed exam simulation.</span>
              </label>
              <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
                <button class="btn-secondary" id="ndaBackBtn">← Back to Hub</button>
                <button class="btn-primary" id="ndaStartBtn" disabled style="opacity:0.5">Begin Timed Exam →</button>
              </div>
            </div>
          </main>
        </div>
      `;

      const chk = document.getElementById('ndaAgreeCheck');
      const startBtn = document.getElementById('ndaStartBtn');
      chk.addEventListener('change', () => {
        startBtn.disabled = !chk.checked;
        startBtn.style.opacity = chk.checked ? '1' : '0.5';
      });
      startBtn.addEventListener('click', () => {
        if (chk.checked) beginTimedExamAfterNDA();
      });
      const cancelFn = () => { exam = null; setExamFullscreen(false); renderExam(); };
      document.getElementById('cancelNdaBtn').addEventListener('click', cancelFn);
      document.getElementById('ndaBackBtn').addEventListener('click', cancelFn);
      return;
    }

    if (exam.stage === 'results') {
      return renderExamResults();
    }

    /* ===== ACTIVE QUESTION SCREEN ===== */
    const isAdaptive = (exam.mode === 'real-cat' || exam.mode === 'quick-cat');
    const q = isAdaptive ? exam.currentQ : exam.pool[exam.idx];
    if (!q) return finishExam('Question pool completed.');

    const dm = getDomainMeta(q.domain);
    const userAns = exam.answers[q.id];
    const isChecked = !!exam.checked[q.id];
    const correctNow = isChecked ? isCorrect(q, userAns) : null;
    const itemNum = isAdaptive ? exam.history.length + 1 : exam.idx + 1;
    const isLastPractice = !isAdaptive && exam.idx === exam.pool.length - 1;
    const struckSet = exam.struck[q.id] || new Set();

    const typeLabel = {
      single: 'Single Choice',
      multi: `Multiple Response (Choose ${q.answer.length})`,
      match: 'Matching (Drag-and-Drop Style)',
      order: 'Ordering / Sequence',
      hotspot: 'Interactive SVG Hotspot'
    }[q.type] || q.type;

    let bodyHtml = '';
    if (q.type === 'single' || q.type === 'multi') {
      const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
      bodyHtml = `<div class="option-list">${q.options.map((opt, i) => {
        const selected = q.type === 'single' ? userAns === i : (userAns || []).includes(i);
        const struck = struckSet.has(i);
        let cls = selected ? 'selected' : '';
        if (isChecked) {
          const isAns = q.type === 'single' ? q.answer === i : q.answer.includes(i);
          if (isAns) cls = 'correct';
          else if (selected && !isAns) cls = 'wrong';
        }
        return `
          <div class="option-row ${struck ? 'struck' : ''}">
            <button class="option-btn ${cls}" data-opt-idx="${i}" ${isChecked ? 'disabled' : ''}>
              <span class="option-key">${letters[i]}</span>
              <span>${esc(opt)}</span>
            </button>
            ${!isChecked ? `<button class="strike-btn" data-strike-idx="${i}" title="Eliminate / strikethrough option">✕</button>` : ''}
          </div>
        `;
      }).join('')}</div>`;
    } else if (q.type === 'match') {
      bodyHtml = q.pairs.map((p, i) => {
        const chosen = (userAns && userAns[i]) || '';
        const borderStyle = isChecked ? (chosen === p.answer ? 'border-color:var(--emerald)' : 'border-color:var(--rose)') : '';
        return `
          <div class="match-row" style="${borderStyle}">
            <div><strong>${i + 1}.</strong> ${esc(p.item)}</div>
            <select data-match-idx="${i}" ${isChecked ? 'disabled' : ''}>
              <option value="">-- Select --</option>
              ${q.choices.map(ch => `<option value="${esc(ch)}" ${chosen === ch ? 'selected' : ''}>${esc(ch)}</option>`).join('')}
            </select>
          </div>
          ${isChecked && chosen !== p.answer ? `<div style="font-size:12px;color:var(--emerald);margin:-4px 0 8px 14px">Correct match: <strong>${esc(p.answer)}</strong></div>` : ''}
        `;
      }).join('');
    } else if (q.type === 'order') {
      const orderArr = userAns || q.items.map((_, i) => i);
      bodyHtml = orderArr.map((itemIdx, pos) => `
        <div class="order-row">
          <span class="order-num">${pos + 1}</span>
          <span class="order-text">${esc(q.items[itemIdx])}</span>
          ${!isChecked ? `
            <div class="order-btns">
              <button data-move-up="${pos}" ${pos === 0 ? 'disabled' : ''} title="Move Up">↑</button>
              <button data-move-down="${pos}" ${pos === orderArr.length - 1 ? 'disabled' : ''} title="Move Down">↓</button>
            </div>
          ` : ''}
        </div>
      `).join('');
      if (isChecked && !correctNow) {
        bodyHtml += `<div style="font-size:12.5px;color:var(--emerald);margin-top:8px"><strong>Correct Order:</strong> ${q.answer.map((idx, n) => `${n + 1}) ${esc(q.items[idx])}`).join(' &nbsp;→&nbsp; ')}</div>`;
      }
    } else if (q.type === 'hotspot') {
      bodyHtml = `
        <div class="diagram-stage hotspot-wrap" id="hotspotStage">${q.svg}</div>
        <div class="hs-btn-row">
          ${q.zones.map(z => {
            let cls = userAns === z.id ? 'btn-primary-sm' : 'btn-subtle';
            if (isChecked) {
              if (z.id === q.answer) cls = 'btn-emerald';
              else if (userAns === z.id) cls = 'btn-danger';
            }
            return `<button class="${cls}" data-hs-btn="${esc(z.id)}" ${isChecked ? 'disabled' : ''}>${esc(z.label)}</button>`;
          }).join('')}
        </div>
      `;
    }

    const innerCard = `
      <div class="question-card">
        <div class="q-meta">
          ${isAdaptive
            ? `<span class="type-badge">${esc(typeLabel)}</span><span class="diff-pill">ISC2 Adaptive Item</span>`
            : `<span class="domain-chip" style="background:${dm.color}">Domain ${dm.number} · ${esc(dm.shortTitle)}</span><span class="type-badge">${esc(typeLabel)}</span><span class="diff-pill">Difficulty ${q.difficulty}/3</span>`
          }
        </div>
        <h2 class="q-prompt">${esc(q.prompt)}</h2>
        ${bodyHtml}
        ${isChecked ? `
          <div class="feedback-box ${correctNow ? 'ok' : 'bad'}">
            <strong>${correctNow ? '✅ Correct!' : '❌ Not quite.'}</strong>
            <div style="margin-top:5px">${esc(q.explanation)}</div>
          </div>
        ` : ''}
      </div>
    `;

    if (isAdaptive) {
      setExamFullscreen(true);
      const countText = exam.mode === 'real-cat'
        ? `Item ${itemNum} · Adaptive (100–125)`
        : `Item ${itemNum} of ${exam.maxItems}`;
      mainContent.innerHTML = `
        <div class="vue-shell">
          <header class="vue-header">
            <div>
              <div class="vue-header-title">ISC2 Certified in Cybersecurity (CC) ${exam.mode === 'real-cat' ? '— Real Exam Simulation' : '— Quick CAT Sprint'}</div>
              <div class="vue-header-sub">Computerized Adaptive Testing · Forward-Only Navigation</div>
            </div>
            <div class="vue-header-right">
              <span class="vue-stat-pill">${countText}</span>
              <span class="vue-stat-pill ${exam.timerSec <= 300 ? 'warn' : ''}" id="vueTimerBadge">⏱ ${formatHMS(exam.timerSec)}</span>
              <button class="vue-tool-btn" id="toggleScratchpadBtn">📝 Scratchpad</button>
              <button class="vue-tool-btn" id="endExamBtn">End Exam</button>
            </div>
          </header>
          <main class="vue-main">
            ${innerCard}
          </main>
          <footer class="vue-footer">
            <span class="lock-note">🔒 No Going Back — clicking Next locks this answer permanently</span>
            <button class="btn-primary" id="nextQBtn">Next →</button>
          </footer>
          <aside class="scratchpad-drawer" id="scratchpadDrawer" ${exam.scratchpadOpen ? '' : 'hidden'}>
            <div class="scratchpad-head">
              <span>Digital Whiteboard / Scratchpad</span>
              <button id="closeScratchpadBtn" style="background:none;border:none;color:#fff;font-size:18px;cursor:pointer">&times;</button>
            </div>
            <div class="scratchpad-body">
              <textarea id="scratchpadText" placeholder="Jot down notes, calculations (SLE=AV×EF, ALE=SLE×ARO), or memory anchors...">${esc(exam.scratchpad)}</textarea>
              <div style="display:flex;justify-content:space-between;gap:8px">
                <button class="btn-subtle" id="insertAnchorsBtn" style="font-size:11.5px;padding:5px 9px">Insert Quick Anchors</button>
                <button class="btn-subtle" id="clearScratchpadBtn" style="font-size:11.5px;padding:5px 9px">Clear</button>
              </div>
            </div>
          </aside>
        </div>
      `;
    } else {
      setExamFullscreen(false);
      const pct = Math.round(((exam.idx + 1) / exam.pool.length) * 100);
      mainContent.innerHTML = `
        <div class="exam-hud">
          <div>
            <strong>Question ${itemNum} of ${exam.pool.length}</strong>
            <div style="font-size:12px;color:var(--text-secondary)">Instant-Feedback Practice Mode</div>
          </div>
          <button class="btn-subtle" id="endExamBtn">End &amp; View Results</button>
        </div>
        <div class="progress-track" style="margin-bottom:16px">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
        ${innerCard}
        <div class="exam-actions">
          <span style="font-size:12.5px;color:var(--text-muted)">
            ${q.type === 'multi' ? `Select ${q.answer.length} options.` : q.type === 'order' ? 'Use ↑ / ↓ buttons to reorder.' : q.type === 'hotspot' ? 'Click directly on the SVG zone or use the buttons.' : ''}
          </span>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            ${!isChecked ? `<button class="btn-emerald" id="checkAnsBtn">Check Answer</button>` : ''}
            <button class="btn-primary" id="nextQBtn">${isLastPractice ? 'Finish &amp; Score →' : 'Next Question →'}</button>
          </div>
        </div>
      `;
    }

    // Apply Hotspot visual classes
    if (q.type === 'hotspot') {
      const stage = document.getElementById('hotspotStage');
      if (stage) {
        stage.querySelectorAll('.hs-zone').forEach(z => {
          const zid = z.dataset.hotspotId;
          z.classList.remove('hs-selected', 'hs-correct', 'hs-wrong');
          if (isChecked) {
            if (zid === q.answer) z.classList.add('hs-correct');
            else if (userAns === zid) z.classList.add('hs-wrong');
          } else if (userAns === zid) {
            z.classList.add('hs-selected');
          }
          if (!isChecked) {
            z.addEventListener('click', () => { exam.answers[q.id] = zid; renderExam(); });
            z.addEventListener('keydown', e => {
              if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); exam.answers[q.id] = zid; renderExam(); }
            });
          }
        });
      }
      mainContent.querySelectorAll('[data-hs-btn]').forEach(btn => {
        btn.addEventListener('click', () => {
          exam.answers[q.id] = btn.dataset.hsBtn;
          renderExam();
        });
      });
    }

    // Single / Multi option handlers
    mainContent.querySelectorAll('[data-opt-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.optIdx, 10);
        if (q.type === 'single') {
          exam.answers[q.id] = idx;
        } else {
          const list = exam.answers[q.id] || [];
          const pos = list.indexOf(idx);
          if (pos >= 0) list.splice(pos, 1);
          else if (list.length < q.answer.length) list.push(idx);
          else { list.shift(); list.push(idx); }
          exam.answers[q.id] = list;
        }
        renderExam();
      });
    });

    // Strikethrough toggle
    mainContent.querySelectorAll('[data-strike-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.strikeIdx, 10);
        if (!exam.struck[q.id]) exam.struck[q.id] = new Set();
        if (exam.struck[q.id].has(idx)) exam.struck[q.id].delete(idx);
        else exam.struck[q.id].add(idx);
        renderExam();
      });
    });

    // Match dropdowns
    mainContent.querySelectorAll('[data-match-idx]').forEach(sel => {
      sel.addEventListener('change', () => {
        const idx = parseInt(sel.dataset.matchIdx, 10);
        if (!exam.answers[q.id]) exam.answers[q.id] = {};
        exam.answers[q.id][idx] = sel.value;
      });
    });

    // Ordering buttons
    mainContent.querySelectorAll('[data-move-up]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = parseInt(btn.dataset.moveUp, 10);
        const arr = exam.answers[q.id];
        if (p > 0) { const t = arr[p - 1]; arr[p - 1] = arr[p]; arr[p] = t; renderExam(); }
      });
    });
    mainContent.querySelectorAll('[data-move-down]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = parseInt(btn.dataset.moveDown, 10);
        const arr = exam.answers[q.id];
        if (p < arr.length - 1) { const t = arr[p + 1]; arr[p + 1] = arr[p]; arr[p] = t; renderExam(); }
      });
    });

    // Scratchpad controls
    document.getElementById('toggleScratchpadBtn')?.addEventListener('click', () => {
      exam.scratchpadOpen = !exam.scratchpadOpen;
      const dr = document.getElementById('scratchpadDrawer');
      if (dr) dr.hidden = !exam.scratchpadOpen;
    });
    document.getElementById('closeScratchpadBtn')?.addEventListener('click', () => {
      exam.scratchpadOpen = false;
      const dr = document.getElementById('scratchpadDrawer');
      if (dr) dr.hidden = true;
    });
    document.getElementById('scratchpadText')?.addEventListener('input', e => {
      exam.scratchpad = e.target.value;
    });
    document.getElementById('clearScratchpadBtn')?.addEventListener('click', () => {
      exam.scratchpad = '';
      const ta = document.getElementById('scratchpadText');
      if (ta) ta.value = '';
    });
    document.getElementById('insertAnchorsBtn')?.addEventListener('click', () => {
      const anchors = [
        'Ethics: Society > Honor/Legal > Employer > Profession',
        'RPO = Past data loss | RTO = Future downtime (RTO <= MTD)',
        'IR: Prep > Detect > Contain > Eradicate > Recover > Lessons',
        'SLE = AV x EF | ALE = SLE x ARO',
        'Ports: SSH 22 | Telnet 23 | DNS 53 | HTTP 80 | HTTPS 443 | RDP 3389'
      ].join('\n');
      exam.scratchpad = exam.scratchpad ? `${exam.scratchpad}\n\n${anchors}` : anchors;
      const ta = document.getElementById('scratchpadText');
      if (ta) ta.value = exam.scratchpad;
    });

    // Check Answer (Practice)
    document.getElementById('checkAnsBtn')?.addEventListener('click', () => {
      if (!hasAnswered(q, exam.answers[q.id])) {
        alert('Please select your answer before checking.');
        return;
      }
      exam.checked[q.id] = true;
      renderExam();
    });

    // Next Question
    document.getElementById('nextQBtn')?.addEventListener('click', () => {
      if (isAdaptive) {
        if (!hasAnswered(q, exam.answers[q.id])) {
          const ok = confirm('You have not completed this question. On the real CAT exam you CANNOT go back. Move on anyway?');
          if (!ok) return;
        }
        const correct = isCorrect(q, exam.answers[q.id]);
        updateCatEstimate(exam, q, correct);
        const stopMsg = checkCatStopping(exam);
        if (stopMsg) return finishExam(stopMsg);
        const nextQ = pickNextCatQuestion(exam);
        if (!nextQ) return finishExam('All available questions completed.');
        exam.currentQ = nextQ;
        exam.usedIds.add(nextQ.id);
        exam.answers[nextQ.id] = initAnswerFor(nextQ);
        renderExam();
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        if (isLastPractice) return finishExam('Practice session completed.');
        exam.idx++;
        renderExam();
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    });

    document.getElementById('endExamBtn')?.addEventListener('click', () => {
      if (isAdaptive) {
        const ok = confirm('End exam early and generate your provisional score report?');
        if (!ok) return;
        return finishExam(`Ended manually after ${exam.history.length} answered items.`);
      }
      finishExam('Practice session ended.');
    });
  }

  function renderAnswerSummary(q, userAns) {
    if (q.type === 'single') {
      return `Your answer: <strong>${userAns !== undefined ? esc(q.options[userAns]) : 'Unanswered'}</strong> &nbsp;·&nbsp; Correct: <strong>${esc(q.options[q.answer])}</strong>`;
    }
    if (q.type === 'hotspot') {
      const yLbl = (q.zones.find(z => z.id === userAns) || {}).label || 'Unanswered';
      const cLbl = (q.zones.find(z => z.id === q.answer) || {}).label || q.answer;
      return `Your zone: <strong>${esc(yLbl)}</strong> &nbsp;·&nbsp; Correct: <strong>${esc(cLbl)}</strong>`;
    }
    if (q.type === 'multi') {
      const yours = (userAns || []).map(i => q.options[i]).join('; ') || 'Unanswered';
      const corr = q.answer.map(i => q.options[i]).join('; ');
      return `Your answer: <strong>${esc(yours)}</strong><br>Correct: <strong>${esc(corr)}</strong>`;
    }
    if (q.type === 'match') {
      return q.pairs.map((p, i) => {
        const c = (userAns && userAns[i]) || '—';
        return `${i + 1}. ${esc(p.item)} → <strong>${esc(c)}</strong> ${c === p.answer ? '✅' : `(Correct: ${esc(p.answer)})`}`;
      }).join('<br>');
    }
    if (q.type === 'order') {
      return `Correct order: <strong>${q.answer.map((idx, n) => `${n + 1}) ${esc(q.items[idx])}`).join(' → ')}</strong>`;
    }
    return '';
  }

  function renderExamResults() {
    setExamFullscreen(false);
    const isAdaptive = (exam.mode === 'real-cat' || exam.mode === 'quick-cat');
    const records = isAdaptive
      ? exam.history.map(h => ({ q: QUESTIONS.find(x => x.id === h.qId), ok: h.correct, pretest: h.pretest }))
      : exam.pool.map(q => ({ q, ok: isCorrect(q, exam.answers[q.id]), pretest: false }));

    const scoredRecords = records.filter(r => !r.pretest);
    const pretestCount = records.length - scoredRecords.length;
    const rawOk = scoredRecords.filter(r => r.ok).length;
    const rawTotal = scoredRecords.length;
    const pct = rawTotal ? Math.round((rawOk / rawTotal) * 100) : 0;
    const scaled = computeFinalScaledScore(exam);
    const passed = scaled >= 700;

    const profRows = DATA.domains.map(d => {
      const ds = scoredRecords.filter(r => r.q.domain === d.id);
      if (!ds.length) return '';
      const ok = ds.filter(r => r.ok).length;
      const dp = Math.round((ok / ds.length) * 100);
      const badgeCls = dp >= 75 ? 'prof-above' : dp >= 60 ? 'prof-near' : 'prof-below';
      const badgeTxt = dp >= 75 ? 'Above Proficiency' : dp >= 60 ? 'Near Proficiency' : 'Below Proficiency';
      return `
        <div class="prof-table-row">
          <div>
            <strong>D${d.number} · ${esc(d.shortTitle)}</strong>
            <div style="font-size:11.5px;color:var(--text-muted)">Weight: ${esc(d.weight)} · ${ok}/${ds.length} scored</div>
          </div>
          <div class="progress-track" style="height:10px">
            <div class="progress-fill" style="width:${dp}%;background:${d.color}"></div>
          </div>
          <span class="prof-badge ${badgeCls}">${badgeTxt}</span>
          <button class="btn-subtle" style="padding:4px 8px;font-size:11.5px" data-nav="${d.id}">Review Notes</button>
        </div>
      `;
    }).join('');

    const filteredReview = records.filter(r => {
      if (exam.reviewFilter === 'missed' && r.ok) return false;
      if (exam.reviewDomain !== 'all' && r.q.domain !== exam.reviewDomain) return false;
      return true;
    });

    mainContent.innerHTML = `
      <div class="score-hero ${passed ? 'pass' : 'fail'}">
        <span class="hero-eyebrow" style="color:${passed ? 'var(--emerald)' : 'var(--rose)'};background:${passed ? 'var(--emerald-soft)' : 'var(--rose-soft)'}">
          ${isAdaptive ? 'OFFICIAL-STYLE PROVISIONAL RESULT · ' : 'PRACTICE SUMMARY · '}${passed ? 'PASS' : 'DID NOT PASS'}
        </span>
        <div class="score-big" style="color:${passed ? 'var(--emerald)' : 'var(--rose)'}">${scaled} / 1000</div>
        <div style="font-size:14.5px;color:var(--text-secondary);margin-bottom:8px">
          Scored Accuracy: <strong>${rawOk} / ${rawTotal} (${pct}%)</strong> &nbsp;·&nbsp; Passing Threshold: <strong>700 / 1000</strong>
          ${pretestCount ? ` &nbsp;·&nbsp; Unscored Pretest: <strong>${pretestCount}</strong>` : ''}
          ${isAdaptive ? ` &nbsp;·&nbsp; Elapsed: <strong>${formatHMS(exam.elapsedSec)}</strong>` : ''}
        </div>
        <div style="font-size:13px;color:var(--text-muted);margin-bottom:16px">${esc(exam.stopReason)}</div>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
          <button class="btn-primary" id="newExamBtn">Back to Exam Launcher</button>
          <button class="btn-secondary" data-nav="comparisons">Review Comparisons Hub</button>
        </div>
      </div>

      ${isAdaptive && exam.history.length ? `
        <div class="diagram-card">
          <div class="diagram-header">
            <div class="diagram-title">📈 Adaptive CAT Score Trajectory</div>
          </div>
          <div class="diagram-stage">${renderCatTrajectorySvg(exam.history)}</div>
        </div>
      ` : ''}

      <div class="comparison-card">
        <h3 style="margin:0 0 8px">ISC2 Domain Proficiency Report</h3>
        <div style="font-size:12px;color:var(--text-muted);margin-bottom:10px">Above Proficiency (≥75%) · Near Proficiency (60–74%) · Below Proficiency (&lt;60%)</div>
        ${profRows}
      </div>

      <div class="section-title">
        <h2>Detailed Item Review (${filteredReview.length})</h2>
        <div class="filter-bar" style="margin:0">
          <button class="filter-pill ${exam.reviewFilter === 'all' ? 'active' : ''}" data-rev-filter="all">All (${records.length})</button>
          <button class="filter-pill ${exam.reviewFilter === 'missed' ? 'active' : ''}" data-rev-filter="missed">Missed Only (${records.filter(r => !r.ok).length})</button>
          <select id="revDomSel" style="padding:5px 10px;border-radius:999px;border:1px solid var(--border);background:var(--bg-input);font-size:12.5px">
            <option value="all" ${exam.reviewDomain === 'all' ? 'selected' : ''}>All Domains</option>
            ${DATA.domains.map(d => `<option value="${d.id}" ${exam.reviewDomain === d.id ? 'selected' : ''}>D${d.number}</option>`).join('')}
          </select>
        </div>
      </div>

      ${filteredReview.length ? filteredReview.map(({ q, ok, pretest }) => {
        const dm = getDomainMeta(q.domain);
        return `
          <div class="review-card ${ok ? 'pass' : 'fail'}">
            <div class="q-meta">
              <span class="domain-chip" style="background:${dm.color}">D${dm.number}</span>
              <span style="font-size:12px;font-weight:700;color:${ok ? 'var(--emerald)' : 'var(--rose)'}">${ok ? '✅ Correct' : '❌ Incorrect'}</span>
              <span class="diff-pill">Diff ${q.difficulty}/3</span>
              ${pretest ? '<span class="pretest-tag">Unscored Pretest Item</span>' : ''}
            </div>
            <div style="font-weight:600;margin-bottom:8px">${esc(q.prompt)}</div>
            <div style="font-size:13px;color:var(--text-secondary);margin-bottom:8px">${renderAnswerSummary(q, exam.answers[q.id])}</div>
            <div style="font-size:13px;background:var(--bg-card-elev);padding:9px 12px;border-radius:8px"><strong>Explanation:</strong> ${esc(q.explanation)}</div>
          </div>
        `;
      }).join('') : `<div class="spec-card" style="text-align:center;padding:24px">🎉 No items match the current review filter!</div>`}
    `;

    document.getElementById('newExamBtn')?.addEventListener('click', () => { exam = null; renderExam(); });
    document.getElementById('revDomSel')?.addEventListener('change', e => { exam.reviewDomain = e.target.value; renderExamResults(); });
  }

  /* ===== GLOBAL LIVE SEARCH ===== */
  function buildSearchIndex() {
    const index = [];
    DATA.domains.forEach(d => {
      d.topics.forEach(t => {
        index.push({
          tag: `D${d.number} Note`,
          title: t.title,
          desc: t.keyPoints[0],
          blob: [t.title, ...t.keyPoints, t.example, t.examTrap].join(' ').toLowerCase(),
          view: d.id,
          target: t.id
        });
      });
      d.comparisons.forEach(c => {
        index.push({
          tag: `D${d.number} Table`,
          title: c.title,
          desc: c.takeaway || '',
          blob: [c.title, c.takeaway || '', ...c.headers, ...c.rows.flat()].join(' ').toLowerCase(),
          view: d.id,
          target: c.id
        });
      });
    });
    Object.keys(DIAGRAMS).forEach(k => {
      index.push({
        tag: 'Diagram',
        title: DIAGRAMS[k].title,
        desc: 'Click to expand interactive SVG diagram',
        blob: DIAGRAMS[k].title.toLowerCase(),
        diagramId: k
      });
    });
    return index;
  }

  const searchIndex = buildSearchIndex();
  const searchInput = document.getElementById('globalSearch');
  const searchResults = document.getElementById('searchResults');

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) { searchResults.hidden = true; searchResults.innerHTML = ''; return; }
    const hits = searchIndex.filter(it => it.blob.includes(q)).slice(0, 10);
    if (!hits.length) {
      searchResults.innerHTML = `<div style="padding:12px 14px;font-size:13px;color:var(--text-secondary)">No matches for "${esc(searchInput.value)}".</div>`;
    } else {
      searchResults.innerHTML = hits.map((h, i) => `
        <button class="search-hit" data-hit-idx="${i}">
          <span class="search-hit-tag">${esc(h.tag)}</span>
          <span class="search-hit-title">${esc(h.title)}</span>
          <div class="search-hit-desc">${esc((h.desc || '').slice(0, 105))}</div>
        </button>
      `).join('');
      searchResults.querySelectorAll('[data-hit-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const hit = hits[parseInt(btn.dataset.hitIdx, 10)];
          searchResults.hidden = true;
          searchInput.value = '';
          if (hit.diagramId) openDiagramModal(hit.diagramId);
          else navigate(hit.view, hit.target);
        });
      });
    }
    searchResults.hidden = false;
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.search-wrap')) searchResults.hidden = true;
  });

  /* ===== GLOBAL DELEGATED HANDLERS ===== */
  mainContent.addEventListener('click', e => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) { navigate(navBtn.dataset.nav); return; }
    const diagBtn = e.target.closest('[data-expand-diagram]');
    if (diagBtn) { openDiagramModal(diagBtn.dataset.expandDiagram); return; }
    const pracBtn = e.target.closest('[data-practice-domain]');
    if (pracBtn) { prepareExamSession('practice', pracBtn.dataset.practiceDomain); return; }
    const cmpBtn = e.target.closest('[data-cmp-domain]');
    if (cmpBtn) { cmpDomainFilter = cmpBtn.dataset.cmpDomain; renderComparisonsHub(); return; }
    const fcBtn = e.target.closest('[data-fc-filter]');
    if (fcBtn) { fcFilter = fcBtn.dataset.fcFilter; fcIndex = 0; fcFlipped = false; renderFlashcards(); return; }
    const revBtn = e.target.closest('[data-rev-filter]');
    if (revBtn && exam) { exam.reviewFilter = revBtn.dataset.revFilter; renderExamResults(); return; }
  });

  mainContent.addEventListener('change', e => {
    const chk = e.target.closest('[data-topic-check]');
    if (chk) {
      state.studiedTopics[chk.dataset.topicCheck] = chk.checked;
      saveState();
      updateSidebarStats();
      if (currentView.startsWith('d')) renderDomain(currentView);
    }
  });

  document.getElementById('navList').addEventListener('click', e => {
    const item = e.target.closest('.nav-item');
    if (item && item.dataset.view) navigate(item.dataset.view);
  });

  document.getElementById('quickExamBtn').addEventListener('click', () => navigate('exam'));
  document.getElementById('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });

  document.getElementById('menuToggle').addEventListener('click', () => {
    sidebar.classList.add('open');
    sidebarBackdrop.classList.add('open');
  });
  document.getElementById('sidebarClose').addEventListener('click', () => {
    sidebar.classList.remove('open');
    sidebarBackdrop.classList.remove('open');
  });
  sidebarBackdrop.addEventListener('click', () => {
    sidebar.classList.remove('open');
    sidebarBackdrop.classList.remove('open');
  });

  document.getElementById('modalClose').addEventListener('click', closeDiagramModal);
  document.getElementById('diagramModal').addEventListener('click', e => {
    if (e.target.id === 'diagramModal') closeDiagramModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDiagramModal();
    if (currentView === 'flashcards' && !e.target.matches('input, select, textarea')) {
      if (e.code === 'Space') {
        e.preventDefault();
        fcFlipped = !fcFlipped;
        document.getElementById('flashcardInner')?.classList.toggle('flipped', fcFlipped);
      } else if (e.key === 'ArrowRight') {
        document.getElementById('fcNext')?.click();
      } else if (e.key === 'ArrowLeft') {
        document.getElementById('fcPrev')?.click();
      }
    }
  });

  function renderCurrentView() {
    if (currentView === 'overview') renderOverview();
    else if (currentView === 'comparisons') renderComparisonsHub();
    else if (currentView === 'flashcards') renderFlashcards();
    else if (currentView === 'exam') renderExam();
    else renderDomain(currentView);
  }

  applyTheme();
  updateSidebarStats();
  renderCurrentView();
})();
