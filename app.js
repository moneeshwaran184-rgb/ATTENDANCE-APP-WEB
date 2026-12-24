/* ============================================================================
   ROLLCALL WEBSITE CONFIG — EASY ONE-PLACE UPDATES
   When you finish signing your release APK:
   1. Copy the signed APK to ./downloads/rollcall-release.apk (NEVER app-debug.apk)
   2. Set apkReady: true, apkUrl, apkSize, and apkSha256 below.
   When you capture real Android screenshots:
   1. Put PNGs into ./assets/screenshots/
   2. Set realImage: './assets/screenshots/<name>.png' on the items below.
   ============================================================================ */
const ROLLCALL_CONFIG = {
  version: '10.0',
  packageId: 'com.rollcall.attendance',
  apkReady: true,
  apkUrl: './downloads/rollcall-release.apk',
  apkFilename: 'rollcall-release.apk',
  apkSize: '17.12 MB',
  apkSha256: 'F2FF3E3563976D2F70A2E2E0D0918225CA7F5B8BF2B6E10445B6E1B9334594F1',
  screenshots: [
    {
      id: 'overview',
      title: 'Overview Screen',
      tag: 'HOME',
      caption: 'Opens directly into class overview with no login—shows class names, confirmed session counts, and quick Take attendance buttons.',
      realImage: '',
    },
    {
      id: 'classes',
      title: 'Classes & Roster',
      tag: 'MANAGE',
      caption: 'Search active or archived classes, import rosters in 5 ways, edit/sort students, or check attendance percentages.',
      realImage: '',
    },
    {
      id: 'take',
      title: 'Take Attendance',
      tag: 'ROLL CALL',
      caption: 'One student spotlighted at a time with large Present & Absent buttons, progress bar, and numbered jump-dots.',
      realImage: '',
    },
    {
      id: 'review',
      title: 'Review & Confirm',
      tag: 'SAFETY',
      caption: 'Search absentees, resolve any unmarked students before locking, then confirm the offline snapshot or pick an export format.',
      realImage: '',
    },
    {
      id: 'history',
      title: 'History & Exports',
      tag: 'REPORTS',
      caption: 'Filter confirmed session snapshots by class, date, or keyword—export PDF, Word (.docx), Excel (.xlsx), CSV, or plain text.',
      realImage: '',
    },
    {
      id: 'settings',
      title: 'Settings & Backup',
      tag: 'OFFLINE',
      caption: 'Light/Dark/System theme, High-Contrast, Large Text, Reduced Motion, local storage indicator, and JSON backup & restore.',
      realImage: '',
    },
  ],
};

/* ============================================================================
   1. APPLY RELEASE CONFIG & APK HONESTY STATE
   ============================================================================ */
function applyReleaseConfig() {
  document.querySelectorAll('.js-app-version').forEach((el) => {
    el.textContent = ROLLCALL_CONFIG.version;
  });

  const downloadButtons = document.querySelectorAll('.js-download-trigger');
  const statusInline = document.querySelector('.js-apk-status-inline');
  const profileStatus = document.querySelector('.js-profile-status');
  const sizeEl = document.querySelector('.js-apk-size');
  const shaEl = document.querySelector('.js-apk-sha');
  const copyBtn = document.querySelector('.js-copy-sha');

  if (ROLLCALL_CONFIG.apkReady && ROLLCALL_CONFIG.apkUrl) {
    const fileLabel = ROLLCALL_CONFIG.apkFilename || 'rollcall.apk';
    downloadButtons.forEach((btn) => {
      btn.setAttribute('href', ROLLCALL_CONFIG.apkUrl);
      btn.setAttribute('download', fileLabel);
      btn.removeAttribute('aria-disabled');
    });
    if (statusInline) {
      statusInline.textContent = `${ROLLCALL_CONFIG.apkSize || 'Direct'} APK`;
    }
    if (profileStatus) {
      profileStatus.textContent = 'Direct Android APK ready';
    }
    if (sizeEl) sizeEl.textContent = ROLLCALL_CONFIG.apkSize || 'Available at download';
    if (shaEl) shaEl.textContent = ROLLCALL_CONFIG.apkSha256 || 'Not available';
    if (copyBtn && ROLLCALL_CONFIG.apkSha256) {
      copyBtn.hidden = false;
      copyBtn.addEventListener('click', () => {
        navigator.clipboard?.writeText(ROLLCALL_CONFIG.apkSha256).then(() => {
          copyBtn.textContent = 'COPIED!';
          setTimeout(() => { copyBtn.textContent = 'COPY'; }, 1600);
        });
      });
    }
  }
}

/* ============================================================================
   2. BUILD SEGMENTED PIXEL STAT BARS (MATCHING SCREENSHOT 2)
   ============================================================================ */
function buildPixelMeters() {
  document.querySelectorAll('.pixel-meter').forEach((meter) => {
    const total = Number(meter.dataset.total || 20);
    const fill = Number(meter.dataset.fill || 0);
    meter.textContent = '';
    for (let i = 0; i < total; i += 1) {
      const seg = document.createElement('span');
      seg.className = i < fill ? 'seg on' : 'seg';
      meter.appendChild(seg);
    }
  });
}

/* ============================================================================
   3. NAVBAR SCROLL STATE & MOBILE MENU
   ============================================================================ */
function initNavigation() {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 42);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* ============================================================================
   4. ILLUSTRATED APP SCREEN PREVIEWS + LIGHTBOX
   ============================================================================ */
function buildMockMarkup(id) {
  switch (id) {
    case 'overview':
      return `
        <div class="phone-mock">
          <div class="phone-mock-top"><span>RollCall</span><span>Offline</span></div>
          <div class="phone-mock-body">
            <span class="mock-chip">2 classes set up</span>
            <div class="mock-card">
              <strong>Choose a class to take attendance</strong>
              <div style="margin-top:6px" class="mock-btn primary">Take attendance</div>
            </div>
            <div class="mock-card">
              <strong>Physics &mdash; Sec A</strong>
              <div style="color:#6b534c;font-size:.66rem">4 attendance sessions</div>
            </div>
          </div>
          <div class="mock-nav"><span class="active">Overview</span><span>Classes</span><span>History</span><span>Settings</span></div>
        </div>`;
    case 'classes':
      return `
        <div class="phone-mock">
          <div class="phone-mock-top"><span>Classes</span><span>Import</span></div>
          <div class="phone-mock-body">
            <div class="mock-card">
              <strong>Math Batch B</strong>
              <div style="color:#6b534c;font-size:.66rem">28 students &bull; 6 confirmed sessions</div>
              <div style="margin-top:5px;display:flex;gap:4px;flex-wrap:wrap">
                <span class="mock-chip">Roster</span>
                <span class="mock-chip ok">Summary</span>
                <span class="mock-chip">CSV</span>
              </div>
            </div>
            <div class="mock-card" style="font-size:.66rem;color:#6b534c">
              Import: CSV/Excel &bull; DOCX/TXT &bull; PDF/OCR &bull; Paste &bull; Type
            </div>
          </div>
          <div class="mock-nav"><span>Overview</span><span class="active">Classes</span><span>History</span><span>Settings</span></div>
        </div>`;
    case 'take':
      return `
        <div class="phone-mock">
          <div class="phone-mock-top"><span>Physics &mdash; Sec A</span><span>12 of 30</span></div>
          <div class="phone-mock-body">
            <div class="mock-bar"><span style="width:40%"></span></div>
            <div style="display:flex;gap:4px">
              <span class="mock-chip ok">10 Present</span>
              <span class="mock-chip bad">2 Absent</span>
            </div>
            <div class="mock-card" style="text-align:center;padding:14px 8px">
              <div style="font-size:.64rem;color:#6b534c">Student 13 of 30</div>
              <strong style="font-size:.96rem">Student Name</strong>
              <div style="font-size:.66rem;color:#6b534c">Roll #13</div>
            </div>
            <div class="mock-btn-row">
              <div class="mock-btn present">&#10003; Present (P)</div>
              <div class="mock-btn absent">&times; Absent (A)</div>
            </div>
          </div>
        </div>`;
    case 'review':
      return `
        <div class="phone-mock">
          <div class="phone-mock-top"><span>Confirm attendance</span><span>Ready</span></div>
          <div class="phone-mock-body">
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;text-align:center">
              <div class="mock-card"><strong style="color:#0d7a5f">27</strong><div style="font-size:.58rem">Present</div></div>
              <div class="mock-card"><strong style="color:#ba1a1a">3</strong><div style="font-size:.58rem">Absent</div></div>
              <div class="mock-card"><strong>0</strong><div style="font-size:.58rem">Left</div></div>
            </div>
            <div class="mock-card" style="font-size:.66rem">
              <strong>Absent students (3)</strong>
              <div style="color:#6b534c">Search &amp; tap to flip to Present before locking.</div>
            </div>
            <div class="mock-btn primary">Confirm attendance</div>
          </div>
        </div>`;
    case 'history':
      return `
        <div class="phone-mock">
          <div class="phone-mock-top"><span>Attendance history</span><span>Saved</span></div>
          <div class="phone-mock-body">
            <div class="mock-card">
              <strong>Physics &mdash; Sec A</strong>
              <div style="font-size:.64rem;color:#6b534c">Frozen roster snapshot</div>
              <div style="margin-top:4px;display:flex;gap:4px">
                <span class="mock-chip ok">27 P</span>
                <span class="mock-chip bad">3 A</span>
              </div>
            </div>
            <div class="mock-card" style="font-size:.64rem;display:flex;gap:4px;flex-wrap:wrap">
              <span class="mock-chip">PDF</span>
              <span class="mock-chip">DOCX</span>
              <span class="mock-chip">XLSX</span>
              <span class="mock-chip">CSV</span>
              <span class="mock-chip">TXT</span>
            </div>
          </div>
          <div class="mock-nav"><span>Overview</span><span>Classes</span><span class="active">History</span><span>Settings</span></div>
        </div>`;
    default:
      return `
        <div class="phone-mock">
          <div class="phone-mock-top"><span>Settings &amp; backup</span><span>Local</span></div>
          <div class="phone-mock-body">
            <div class="mock-card" style="font-size:.66rem">
              <strong>Display</strong>
              <div>Theme &bull; High-Contrast &bull; Large Text &bull; Reduced Motion</div>
            </div>
            <div class="mock-card" style="font-size:.66rem">
              <strong>JSON Backup &amp; Restore</strong>
              <div style="margin-top:4px;display:flex;gap:4px">
                <span class="mock-chip">Save .json</span>
                <span class="mock-chip ok">Merge / Replace</span>
              </div>
            </div>
          </div>
          <div class="mock-nav"><span>Overview</span><span>Classes</span><span>History</span><span class="active">Settings</span></div>
        </div>`;
  }
}

function initScreensGallery() {
  const grid = document.getElementById('screens-grid');
  const lightbox = document.getElementById('lightbox');
  const lbTitle = document.getElementById('lightbox-title');
  const lbBody = document.getElementById('lightbox-body');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbClose = document.getElementById('lightbox-close');
  if (!grid || !lightbox) return;

  let lastFocused = null;

  const openLightbox = (item) => {
    lastFocused = document.activeElement;
    lbTitle.textContent = item.title;
    if (item.realImage) {
      lbBody.innerHTML = `<img src="${item.realImage}" alt="${item.title} screenshot" class="screen-real-img" style="max-height:65vh;margin-inline:auto" />`;
    } else {
      lbBody.innerHTML = buildMockMarkup(item.id);
    }
    lbCaption.textContent = item.realImage
      ? item.caption
      : `Illustrated preview (real phone capture not yet added). ${item.caption}`;
    lightbox.hidden = false;
    lbClose.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  ROLLCALL_CONFIG.screenshots.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'screen-card';
    const visual = item.realImage
      ? `<img src="${item.realImage}" alt="${item.title} real RollCall screenshot" class="screen-real-img" />`
      : buildMockMarkup(item.id);
    btn.innerHTML = `
      ${visual}
      <div class="screen-pill-row">
        <span>${item.tag}</span>
        <span>${item.realImage ? 'SCREENSHOT' : 'ILLUSTRATED'}</span>
      </div>
      <h3 class="screen-card-title pixel-font">${item.title}</h3>
      <p class="screen-card-caption">${item.caption}</p>
    `;
    btn.addEventListener('click', () => openLightbox(item));
    grid.appendChild(btn);
  });

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });
}

/* ============================================================================
   5. INTERACTIVE PIXEL-ART SCHOOL / COLLEGE CAMPUS HERO CANVAS
   No walking children: features a detailed multi-wing school & college
   campus with clock tower, waving flag, columns, classroom chalkboard,
   campus bench with colorful backpacks, ROLLCALL signpost, trees, and
   floating clickable checkmark tokens updating the navbar counter.
   ============================================================================ */
function initClassroomCanvas() {
  const canvas = document.getElementById('classroom-canvas');
  const jumpBtn = document.getElementById('jump-hint-btn');
  if (!canvas || !canvas.getContext) return;

  const ctx = canvas.getContext('2d');
  // Logical pixel grid (320x80 scaled cleanly -> crisp pixel art)
  const W = 320;
  const H = 80;
  canvas.width = W;
  canvas.height = H;

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  let collectedCount = 0;
  let teacherJumpY = 0;
  let teacherJumpVy = 0;
  let tick = 0;

  const tokens = [
    { x: 204, y: 24, baseY: 24, collected: false },
    { x: 218, y: 20, baseY: 20, collected: false },
    { x: 232, y: 24, baseY: 24, collected: false },
  ];

  const sparkles = [];

  const updateCounter = () => {};

  const triggerJumpOrCollect = () => {
    if (teacherJumpY === 0) {
      teacherJumpVy = -2.6;
    }
    const nextToken = tokens.find((t) => !t.collected);
    if (nextToken) {
      collectToken(nextToken);
    } else if (collectedCount < 99) {
      tokens.forEach((t) => { t.collected = false; });
    }
  };

  const collectToken = (t) => {
    if (t.collected) return;
    t.collected = true;
    collectedCount += 1;
    updateCounter();
    for (let i = 0; i < 6; i += 1) {
      sparkles.push({
        x: t.x + 4,
        y: t.y + 4,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -0.6 - Math.random() * 1.2,
        life: 24,
      });
    }
  };

  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const lx = ((e.clientX - rect.left) / rect.width) * W;
    const ly = ((e.clientY - rect.top) / rect.height) * H;
    let hit = false;
    tokens.forEach((t) => {
      if (!t.collected && Math.abs(lx - (t.x + 4)) < 12 && Math.abs(ly - (t.y + 4)) < 12) {
        collectToken(t);
        hit = true;
      }
    });
    if (!hit) triggerJumpOrCollect();
  });

  if (jumpBtn) {
    jumpBtn.addEventListener('click', triggerJumpOrCollect);
  }

  document.addEventListener('keydown', (e) => {
    if (
      e.code === 'Space' &&
      !['INPUT', 'TEXTAREA', 'BUTTON', 'A', 'SELECT'].includes(document.activeElement?.tagName)
    ) {
      e.preventDefault();
      triggerJumpOrCollect();
    }
  });

  // Pixel drawing helper
  const r = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Crisp 3x5 pixel bitmap font — zero browser font anti-aliasing / blur!
  const PIXEL_FONT = {
    A: ['010', '101', '111', '101', '101'],
    C: ['111', '100', '100', '100', '111'],
    E: ['111', '100', '110', '100', '111'],
    G: ['111', '100', '101', '101', '111'],
    L: ['100', '100', '100', '100', '111'],
    O: ['111', '101', '101', '101', '111'],
    R: ['110', '101', '110', '101', '101'],
  };

  function drawPixelText(text, startX, startY, color) {
    let cursorX = Math.round(startX);
    const y0 = Math.round(startY);
    ctx.fillStyle = color;
    for (let i = 0; i < text.length; i += 1) {
      const glyph = PIXEL_FONT[text[i]];
      if (glyph) {
        for (let row = 0; row < glyph.length; row += 1) {
          for (let col = 0; col < glyph[row].length; col += 1) {
            if (glyph[row][col] === '1') {
              ctx.fillRect(cursorX + col, y0 + row, 1, 1);
            }
          }
        }
      }
      cursorX += 4;
    }
  }

  function drawMountains() {
    const peaks = [
      { cx: 14, bw: 44, h: 24 },
      { cx: 52, bw: 42, h: 26 },
      { cx: 108, bw: 56, h: 30 },
      { cx: 214, bw: 54, h: 28 },
      { cx: 274, bw: 52, h: 30 },
      { cx: 310, bw: 40, h: 24 },
    ];
    peaks.forEach((p) => {
      for (let i = 0; i < p.h; i += 2) {
        const w = Math.max(4, Math.round((p.bw * i) / p.h));
        r(p.cx - w / 2, 52 - p.h + i, w, 2, i < 6 ? '#c8bdf5' : '#a594e8');
      }
    });
  }

  function drawHills() {
    for (let x = 0; x < W; x += 2) {
      const h = Math.round(
        11 + Math.sin(x * 0.04) * 5 + Math.cos(x * 0.02 + 1.2) * 3,
      );
      r(x, 54 - h, 2, h + 6, '#59b36b');
      r(x, 54 - h, 2, 2, '#73cc83');
    }
  }

  function drawTree(x, y, tall = false) {
    const trunkH = tall ? 9 : 6;
    r(x + 3, y + 6, 2, trunkH, '#6e4528');
    r(x + 1, y + 1, 6, 6, '#2f7d47');
    r(x, y + 2, 8, 4, '#3fa15c');
    r(x + 2, y, 4, 2, '#59b36b');
    r(x + 2, y + 3, 1, 1, '#96de9f');
  }

  function drawWindow(x, y, w = 5, h = 6) {
    r(x, y, w, h, '#1a132b');
    r(x + 1, y + 1, w - 2, h - 2, '#88cef0');
    r(x + 1, y + 1, Math.max(1, w - 3), 2, '#dff4fd');
    if (w >= 5) r(x + Math.floor(w / 2), y + 1, 1, h - 2, '#3b7396');
  }

  function drawCollegeCampus() {
    const baseY = 53;

    // --- LEFT WING (Classrooms) ---
    r(42, 29, 44, 24, '#1a132b');
    r(43, 30, 42, 22, '#f5e4cb');
    // Terracotta sloped roof
    r(39, 27, 50, 3, '#1a132b');
    r(40, 26, 48, 3, '#c9513c');
    r(42, 25, 44, 1, '#e87a64');
    // Two rows of classroom windows
    for (let i = 0; i < 4; i += 1) {
      drawWindow(47 + i * 9, 33, 6, 6);
      drawWindow(47 + i * 9, 42, 6, 6);
    }

    // --- RIGHT WING (Library / Science Hall) ---
    r(156, 29, 44, 24, '#1a132b');
    r(157, 30, 42, 22, '#f5e4cb');
    r(153, 27, 50, 3, '#1a132b');
    r(154, 26, 48, 3, '#c9513c');
    r(156, 25, 44, 1, '#e87a64');
    for (let i = 0; i < 4; i += 1) {
      drawWindow(161 + i * 9, 33, 6, 6);
      drawWindow(161 + i * 9, 42, 6, 6);
    }

    // --- CENTER MAIN COLLEGE / SCHOOL HALL ---
    r(82, 22, 78, 31, '#1a132b');
    r(83, 23, 76, 29, '#fdf6e3');
    // Subtle brick stripe bands
    r(83, 36, 76, 2, '#e3d1b3');
    r(83, 49, 76, 3, '#c9b393');

    // Grand pitched pediment roof
    for (let i = 0; i < 8; i += 1) {
      r(79 + i * 4, 22 - i, 84 - i * 8, 1, i === 7 ? '#1a132b' : '#b83c2b');
    }
    r(80, 21, 82, 2, '#d94f3d');
    r(79, 22, 84, 1, '#1a132b');

    // Tall central Clock Tower
    r(110, 8, 22, 16, '#1a132b');
    r(111, 9, 20, 14, '#fdf6e3');
    // Clock tower cap roof
    for (let i = 0; i < 6; i += 1) {
      r(109 + i * 2, 8 - i, 24 - i * 4, 1, '#261c3d');
    }
    // Clock face
    r(117, 11, 8, 8, '#1a132b');
    r(118, 12, 6, 6, '#fffdf5');
    r(120, 13, 1, 3, '#1a132b');
    r(121, 15, 2, 1, '#d94f3d');
    // Spire & waving orange campus flag
    r(120, 0, 2, 6, '#1a132b');
    const wave = reducedMotion ? 0 : Math.round(Math.sin(tick * 0.08) * 1);
    r(122, 0 + wave, 11, 5, '#ef9328');
    r(122, 2 + wave, 11, 1, '#ffd24c');

    // Facade sign ("COLLEGE") drawn with crisp 3x5 pixel bitmap glyphs (no blur)
    r(101, 24, 40, 8, '#1a132b');
    r(102, 25, 38, 6, '#261c3d');
    drawPixelText('COLLEGE', 107, 26, '#ffd24c');

    // 4 classical pillars framing the main portico
    [99, 108, 131, 140].forEach((px) => {
      r(px, 31, 4, 21, '#e8dcc0');
      r(px + 3, 31, 1, 21, '#c7b493');
      r(px - 1, 31, 6, 2, '#fdf6e3');
      r(px - 1, 50, 6, 2, '#d9c8aa');
    });

    // Double arched main entrance doors
    r(115, 39, 12, 13, '#1a132b');
    r(116, 40, 5, 12, '#8f4c38');
    r(122, 40, 5, 12, '#8f4c38');
    r(120, 46, 1, 1, '#ffd24c');
    r(122, 46, 1, 1, '#ffd24c');
    // Steps
    r(111, 51, 20, 2, '#e3d5b8');

    // Upper & side hall windows
    [87, 93, 147, 152].forEach((wx) => {
      drawWindow(wx, 27, 4, 6);
    });
    drawWindow(87, 38, 7, 7);
    drawWindow(148, 38, 7, 7);

    // Low campus hedge bushes along the base
    [35, 60, 184, 202].forEach((bx) => {
      r(bx, baseY - 3, 10, 4, '#2f7d47');
      r(bx + 1, baseY - 4, 8, 2, '#59b36b');
    });
  }

  function drawCampusBenchAndBags(x, y) {
    // Wooden bench legs + seat + backrest
    r(x + 2, y + 7, 2, 4, '#4f2f1b');
    r(x + 26, y + 7, 2, 4, '#4f2f1b');
    r(x, y + 6, 30, 2, '#b5733e');
    r(x, y + 2, 30, 3, '#8f5228');
    r(x + 1, y + 2, 28, 1, '#c9884f');

    // 3 colorful pixel schoolbags/backpacks resting neatly on/by the bench!
    // Bag 1 (Orange)
    r(x + 2, y - 3, 7, 9, '#1a132b');
    r(x + 3, y - 2, 5, 7, '#ef9328');
    r(x + 4, y + 1, 3, 3, '#ffd24c');
    r(x + 4, y - 4, 3, 1, '#1a132b');

    // Bag 2 (Lavender)
    r(x + 11, y - 4, 7, 10, '#1a132b');
    r(x + 12, y - 3, 5, 8, '#a594e8');
    r(x + 13, y + 1, 3, 3, '#d6ccfa');
    r(x + 13, y - 5, 3, 1, '#1a132b');

    // Bag 3 (Coral Red)
    r(x + 21, y - 2, 7, 8, '#1a132b');
    r(x + 22, y - 1, 5, 6, '#d94f3d');
    r(x + 23, y + 2, 3, 2, '#ffad9e');
    r(x + 23, y - 3, 3, 1, '#1a132b');
  }

  function drawChalkboardDesk(x, y) {
    r(x, y, 26, 15, '#1a132b');
    r(x + 1, y + 1, 24, 12, '#286147');
    r(x, y + 14, 26, 2, '#a36535');
    // Mini attendance checklist rows
    r(x + 3, y + 3, 2, 2, '#59b36b');
    r(x + 7, y + 4, 12, 1, '#fdf6e3');
    r(x + 3, y + 7, 2, 2, '#59b36b');
    r(x + 7, y + 8, 9, 1, '#fdf6e3');
    r(x + 3, y + 10, 2, 2, '#d94f3d');
    r(x + 7, y + 11, 13, 1, '#ffd24c');
    // Legs
    r(x + 3, y + 16, 2, 7, '#6e4528');
    r(x + 21, y + 16, 2, 7, '#6e4528');
  }

  function drawSignpost(x, y) {
    // 37px wide sign fits crisp 3x5 bitmap "ROLLCALL" (31px wide + 3px padding each side)
    r(x + 17, y + 13, 4, 14, '#1a132b');
    r(x + 18, y + 14, 2, 12, '#7d4d2c');
    r(x, y, 39, 14, '#1a132b');
    r(x + 1, y + 1, 37, 12, '#fdf6e3');
    r(x + 1, y + 10, 37, 3, '#ef9328');
    drawPixelText('ROLLCALL', x + 4, y + 3, '#1a132b');
  }

  function drawStreetLamp(x, y) {
    r(x + 2, y + 5, 2, 22, '#261c3d');
    r(x + 1, y + 25, 4, 2, '#1a132b');
    r(x, y + 1, 6, 5, '#1a132b');
    r(x + 1, y + 2, 4, 3, '#fff5c2');
    r(x + 1, y, 4, 1, '#261c3d');
  }

  function drawTeacher(x, y) {
    // Feet
    r(x + 3, y + 16, 3, 2, '#1a132b');
    r(x + 8, y + 16, 3, 2, '#1a132b');
    // Trousers
    r(x + 3, y + 12, 8, 4, '#261c3d');
    // Teacher blazer + cream shirt
    r(x + 2, y + 7, 10, 6, '#1a132b');
    r(x + 3, y + 8, 8, 4, '#3a6ea5');
    r(x + 6, y + 8, 2, 4, '#fdf6e3');
    // Head
    r(x + 3, y + 1, 8, 7, '#1a132b');
    r(x + 4, y + 2, 6, 5, '#f2b891');
    r(x + 3, y, 8, 2, '#5c3420');
    r(x + 5, y + 4, 1, 2, '#1a132b');
    r(x + 8, y + 4, 1, 2, '#1a132b');
    // Held RollCall clipboard
    r(x + 11, y + 8, 6, 7, '#1a132b');
    r(x + 12, y + 9, 4, 5, '#fdf6e3');
    r(x + 13, y + 7, 2, 2, '#ffd24c');
    r(x + 13, y + 10, 2, 1, '#59b36b');
    r(x + 13, y + 12, 2, 1, '#d94f3d');
  }

  function drawCheckToken(t) {
    if (t.collected) return;
    const bob = reducedMotion ? 0 : Math.round(Math.sin(tick * 0.1 + t.x * 0.2) * 2);
    const y = t.baseY + bob;
    t.y = y;
    r(t.x, y, 9, 9, '#1a132b');
    r(t.x + 1, y + 1, 7, 7, '#ffd24c');
    r(t.x + 1, y + 1, 7, 1, '#fff5c2');
    r(t.x + 2, y + 4, 1, 1, '#2f7d47');
    r(t.x + 3, y + 5, 1, 1, '#2f7d47');
    r(t.x + 4, y + 4, 1, 1, '#2f7d47');
    r(t.x + 5, y + 3, 1, 1, '#2f7d47');
    r(t.x + 6, y + 2, 1, 1, '#2f7d47');
  }

  function drawGround() {
    // Checkered campus grass lawn
    r(0, 52, W, 10, '#3e8c54');
    for (let x = 0; x < W; x += 4) {
      r(x, 52, 2, 2, '#59b36b');
      r(x + 2, 54, 2, 2, '#59b36b');
      r(x, 56, 2, 2, '#4ea362');
    }
    // Paved walkway in front of college entrance
    r(104, 52, 34, 9, '#dfd3bd');
    r(104, 52, 34, 1, '#f5ecdb');
    r(104, 57, 34, 1, '#c4b397');

    // Low campus fence
    r(0, 60, W, 2, '#73cc83');
    for (let x = 0; x < W; x += 18) {
      r(x, 58, 3, 7, '#59b36b');
      r(x + 1, 58, 1, 6, '#96de9f');
    }
    // Brown pixel earth band
    r(0, 64, W, 16, '#694127');
    r(0, 64, W, 2, '#4f2f1b');
    for (let x = 4; x < W; x += 16) {
      r(x, 68, 2, 1, '#e8cfa6');
      r(x + 7, 73, 3, 1, '#c9a67a');
      r(x + 11, 69, 1, 2, '#fdf6e3');
    }
  }

  function render() {
    tick += 1;

    if (teacherJumpY < 0 || teacherJumpVy < 0) {
      teacherJumpY += teacherJumpVy;
      teacherJumpVy += 0.24;
      if (teacherJumpY >= 0) {
        teacherJumpY = 0;
        teacherJumpVy = 0;
      }
    }

    // Warm cream horizon behind the campus landscape
    r(0, 0, W, H, '#fdf6e3');
    drawMountains();
    drawHills();

    // Campus background trees flanking the buildings
    drawTree(8, 39, true);
    drawTree(22, 41, false);
    drawTree(212, 40, false);
    drawTree(286, 38, true);
    drawTree(302, 41, false);

    // Grand multi-wing School / College Campus in the background
    drawCollegeCampus();

    // Foreground ground, walkway, fence & earth
    drawGround();

    // Campus props: bench with backpacks, chalkboard, signpost, lamp
    drawStreetLamp(31, 27);
    drawCampusBenchAndBags(49, 44);
    drawChalkboardDesk(222, 36);
    drawSignpost(254, 38);

    // Teacher standing on the campus walkway with the RollCall clipboard
    drawTeacher(114, 44 + teacherJumpY);

    // Collectible floating checkmark tokens
    tokens.forEach(drawCheckToken);

    // Pop sparkles
    for (let i = sparkles.length - 1; i >= 0; i -= 1) {
      const sp = sparkles[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.08;
      sp.life -= 1;
      r(sp.x, sp.y, 2, 2, sp.life % 2 === 0 ? '#ffd24c' : '#59b36b');
      if (sp.life <= 0) sparkles.splice(i, 1);
    }

    if (!reducedMotion) {
      requestAnimationFrame(render);
    }
  }

  render();
}

/* ============================================================================
   BOOT
   ============================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  applyReleaseConfig();
  buildPixelMeters();
  initNavigation();
  initScreensGallery();
  initClassroomCanvas();
});
