(() => {
  'use strict';

  // 14 varied chapters (~112 seconds total): mix of STILL photos, MOVING photos,
  // dark LANGA photo-filled letters, 3-panel editorial B&W+color collages, and pure fireworks sky!
  const CHAPTERS = [
    {
      id: 'temple',
      type: 'dark',
      motion: 'stillHold',
      duration: 3.0,
      hero: 'assets/photos/2.jpg',
      left: 'assets/photos/1.jpg',
      right: 'assets/photos/1.jpg',
      orbL: 'assets/photos/10.jpg',
      orbR: 'assets/photos/11.jpg',
      fwRate: 0.32
    },
    {
      id: 'scroll-1',
      type: 'scroll',
      dir: 'left',
      duration: 3.0,
      orbL: 'assets/photos/8.jpg',
      orbR: 'assets/photos/6.jpg',
      fwRate: 0.32
    },
    {
      id: 'langa-1',
      type: 'name',
      duration: 3.0,
      bg: 'assets/photos/3.jpg',
      orbL: 'assets/photos/7.jpg',
      orbR: 'assets/photos/9.jpg',
      fwRate: 0.28
    },
    {
      id: 'trio-1',
      type: 'trio',
      duration: 3.0,
      left: 'assets/photos/8.jpg',
      center: 'assets/photos/6.jpg',
      right: 'assets/photos/7.jpg',
      words: ['KIND', 'HARDWORKING', 'FOCUSED', 'POSITIVE', 'GROWING', 'ALWAYS'],
      script: 'Best<br />Friend',
      orbL: 'assets/photos/5.jpg',
      orbR: 'assets/photos/11.jpg',
      fwRate: 0.3
    },
    {
      id: 'sky-1',
      type: 'sky',
      duration: 3.0,
      bg: 'assets/photos/8.jpg',
      bgPos: 'center 28%',
      orbL: 'assets/photos/10.jpg',
      orbR: 'assets/photos/2.jpg',
      fwRate: 0.16
    },
    {
      id: 'beach-move',
      type: 'dark',
      motion: 'panUp',
      duration: 3.0,
      hero: 'assets/photos/3.jpg',
      left: 'assets/photos/1.jpg',
      right: 'assets/photos/2.jpg',
      orbL: 'assets/photos/8.jpg',
      orbR: 'assets/photos/6.jpg',
      fwRate: 0.34
    },
    {
      id: 'roadtrip-still',
      type: 'dark',
      motion: 'stillHold',
      duration: 3.0,
      hero: 'assets/photos/11.jpg',
      left: 'assets/photos/9.jpg',
      right: 'assets/photos/3.jpg',
      orbL: 'assets/photos/4.jpg',
      orbR: 'assets/photos/7.jpg',
      fwRate: 0.34
    },
    {
      id: 'trio-2',
      type: 'trio',
      duration: 3.0,
      left: 'assets/photos/4.jpg',
      center: 'assets/photos/8.jpg',
      right: 'assets/photos/5.jpg',
      words: ['LOYAL', 'FUNNY', 'BOLD', 'CARING', 'GENUINE', 'LEGEND'],
      script: 'Pure<br />Vibes',
      orbL: 'assets/photos/3.jpg',
      orbR: 'assets/photos/9.jpg',
      fwRate: 0.28
    },
    {
      id: 'rainy-pan',
      type: 'dark',
      motion: 'panRight',
      duration: 3.0,
      hero: 'assets/photos/9.jpg',
      left: 'assets/photos/11.jpg',
      right: 'assets/photos/10.jpg',
      orbL: 'assets/photos/2.jpg',
      orbR: 'assets/photos/4.jpg',
      fwRate: 0.34
    },
    {
      id: 'dramatic-zoom',
      type: 'dark',
      motion: 'slowZoom',
      duration: 3.0,
      hero: 'assets/photos/10.jpg',
      left: 'assets/photos/3.jpg',
      right: 'assets/photos/11.jpg',
      orbL: 'assets/photos/6.jpg',
      orbR: 'assets/photos/8.jpg',
      fwRate: 0.28
    },
    {
      id: 'scroll-2',
      type: 'scroll',
      dir: 'right',
      duration: 3.0,
      orbL: 'assets/photos/2.jpg',
      orbR: 'assets/photos/10.jpg',
      fwRate: 0.28
    },
    {
      id: 'sky-2',
      type: 'sky',
      duration: 3.0,
      bg: 'assets/photos/2.jpg',
      bgPos: 'center 42%',
      orbL: 'assets/photos/7.jpg',
      orbR: 'assets/photos/5.jpg',
      fwRate: 0.15
    },
    {
      id: 'sharp-still',
      type: 'dark',
      motion: 'stillHold',
      duration: 3.0,
      hero: 'assets/photos/7.jpg',
      left: 'assets/photos/4.jpg',
      right: 'assets/photos/5.jpg',
      orbL: 'assets/photos/1.jpg',
      orbR: 'assets/photos/10.jpg',
      fwRate: 0.32
    },
    {
      id: 'candid-pan',
      type: 'dark',
      motion: 'panLeft',
      duration: 3.0,
      hero: 'assets/photos/5.jpg',
      left: 'assets/photos/8.jpg',
      right: 'assets/photos/6.jpg',
      orbL: 'assets/photos/9.jpg',
      orbR: 'assets/photos/11.jpg',
      fwRate: 0.3
    },
    {
      id: 'grand-finale',
      type: 'dark',
      motion: 'slowZoomOut',
      duration: 3.0,
      hero: 'assets/photos/8.jpg',
      left: 'assets/photos/2.jpg',
      right: 'assets/photos/6.jpg',
      orbL: 'assets/photos/10.jpg',
      orbR: 'assets/photos/3.jpg',
      fwRate: 0.18
    }
  ];

  const ALL_PHOTOS = Array.from({ length: 11 }, (_, i) => `assets/photos/${i + 1}.jpg`);
  ALL_PHOTOS.forEach((src) => {
    const im = new Image();
    im.src = src;
  });

  // DOM refs
  const $ = (id) => document.getElementById(id);
  const els = {
    photoBackdrop: $('photoBackdrop'),
    sideLeft: $('sideLeft'),
    sideRight: $('sideRight'),
    heroA: $('heroA'),
    heroB: $('heroB'),
    nameScene: $('nameScene'),
    nameBgImg: $('nameBgImg'),
    trioScene: $('trioScene'),
    trioLeftImg: $('trioLeftImg'),
    trioCenterImg: $('trioCenterImg'),
    trioRightImg: $('trioRightImg'),
    trioWordsLeft: $('trioWordsLeft'),
    trioScript: $('trioScript'),
    scrollScene: $('scrollScene'),
    scrollTrack: $('scrollTrack'),
    skyScene: $('skyScene'),
    skyBgImg: $('skyBgImg'),
    orbLeftImg: $('orbLeftImg'),
    orbRightImg: $('orbRightImg'),
    slideDots: $('slideDots'),
    fxCanvas: $('fxCanvas'),
    btnMusic: $('btnMusic'),
    inpSong: $('inpSong'),
    songChipLabel: $('songChipLabel'),
    btnPause: $('btnPause'),
    btnFullscreen: $('btnFullscreen'),
    tapOverlay: $('tapOverlay'),
    btnTapStart: $('btnTapStart'),
    toast: $('toast')
  };

  // State
  let chapterIdx = 0;
  let chapterElapsed = 0;
  let isPaused = true;
  let hasStarted = false;
  let heroSlot = 'a';
  let lastTs = null;
  let fwTimer = 0;
  let confettiTimer = 0;
  let orbCycleTimer = 0;
  let orbCycleIdx = 0;
  let audioEnabled = true;
  let customAudio = null;

  let toastTimer;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.add('hidden'), 2200);
  }

  // ---------- Build Bottom Dots ----------
  function buildDots() {
    els.slideDots.innerHTML = '';
    CHAPTERS.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.className = `dot${idx === chapterIdx ? ' active' : ''}`;
      btn.setAttribute('aria-label', `Chapter ${idx + 1}`);
      btn.addEventListener('click', () => goToChapter(idx));
      els.slideDots.appendChild(btn);
    });
  }

  function updateDots() {
    els.slideDots.querySelectorAll('.dot').forEach((d, i) => {
      d.classList.toggle('active', i === chapterIdx);
    });
  }

  // Build seamless infinite horizontal scroll filmstrip (duplicated for zero-jump loop!)
  function buildScrollTrack(reverse = false) {
    const order = reverse
      ? [8, 3, 11, 6, 2, 9, 10, 7, 5, 4, 1]
      : [2, 8, 6, 11, 3, 10, 9, 7, 5, 1, 4];
    const items = [...order, ...order];
    els.scrollTrack.innerHTML = items
      .map((n) => `<div class="scroll-card"><img src="assets/photos/${n}.jpg" alt="" /></div>`)
      .join('');
    els.scrollTrack.classList.remove('dir-left', 'dir-right');
    void els.scrollTrack.offsetWidth;
    els.scrollTrack.classList.add(reverse ? 'dir-right' : 'dir-left');
  }

  // ---------- Apply Chapter ----------
  function goToChapter(idx) {
    chapterIdx = (idx + CHAPTERS.length) % CHAPTERS.length;
    chapterElapsed = 0;
    const ch = CHAPTERS[chapterIdx];

    // Swap glowing corner orbs smoothly
    swapOrb(els.orbLeftImg, ch.orbL);
    swapOrb(els.orbRightImg, ch.orbR);

    els.nameScene.classList.remove('active');
    els.trioScene.classList.remove('active');
    els.scrollScene.classList.remove('active');
    els.skyScene.classList.remove('active');

    if (ch.type === 'name') {
      els.nameScene.classList.add('active');
      els.photoBackdrop.style.opacity = '0';
      if (ch.bg && els.nameBgImg) {
        els.nameBgImg.style.backgroundImage = `url('${ch.bg}')`;
      }
      for (let i = 0; i < 4; i++) {
        spawnBurst(VW * (0.2 + i * 0.2), VH * (0.22 + (i % 2) * 0.14), false);
      }
      spawnGlitterShower(40);
    } else if (ch.type === 'scroll') {
      buildScrollTrack(ch.dir === 'right');
      els.scrollScene.classList.add('active');
      els.photoBackdrop.style.opacity = '0';
      spawnBurst(VW * 0.22, VH * 0.22, false);
      spawnBurst(VW * 0.78, VH * 0.22, false);
      spawnGlitterShower(28);
    } else if (ch.type === 'trio') {
      els.trioScene.classList.add('active');
      els.photoBackdrop.style.opacity = '0';
      els.trioLeftImg.src = ch.left;
      els.trioCenterImg.src = ch.center;
      els.trioRightImg.src = ch.right;
      els.trioWordsLeft.innerHTML = ch.words.map((w) => `<span>${w}</span>`).join('');
      els.trioScript.innerHTML = ch.script;
      spawnBurst(VW * 0.28, VH * 0.24, false);
      spawnBurst(VW * 0.72, VH * 0.24, false);
      spawnGlitterShower(30);
    } else if (ch.type === 'sky') {
      els.skyScene.classList.add('active');
      els.photoBackdrop.style.opacity = '0';
      if (ch.bg && els.skyBgImg) {
        els.skyBgImg.style.backgroundImage = `url('${ch.bg}')`;
        els.skyBgImg.style.backgroundPosition = ch.bgPos || 'center 34%';
      }
      for (let i = 0; i < 4; i++) {
        spawnBurst(VW * (0.16 + i * 0.22), VH * (0.18 + (i % 2) * 0.14), false);
      }
      spawnNameRocket(VW * 0.5, VH * 0.24, 1.05);
      spawnGlitterShower(36);
    } else {
      els.photoBackdrop.style.opacity = '1';
      els.sideLeft.style.backgroundImage = `url('${ch.left}')`;
      els.sideRight.style.backgroundImage = `url('${ch.right}')`;

      const inc = heroSlot === 'a' ? els.heroB : els.heroA;
      const out = heroSlot === 'a' ? els.heroA : els.heroB;
      heroSlot = heroSlot === 'a' ? 'b' : 'a';
      inc.src = ch.hero;
      inc.style.animation = 'none';
      void inc.offsetWidth;
      const anim = ch.motion || 'stillHold';
      inc.style.animation = anim === 'stillHold' ? 'none' : `${anim} ${ch.duration + 1}s ease-out forwards`;
      inc.style.transform = anim === 'stillHold' ? 'scale(1)' : '';
      inc.classList.add('active');
      out.classList.remove('active');

      spawnBurst(VW * 0.34, VH * 0.26, false);
      spawnBurst(VW * 0.66, VH * 0.24, false);
      if (ch.id === 'temple' || ch.id === 'grand-finale') {
        spawnNameRocket(VW * 0.5, VH * 0.22, ch.id === 'grand-finale' ? 1.15 : 1.0);
      }
    }

    updateDots();
  }

  function swapOrb(imgEl, src) {
    if (imgEl.dataset.src === src) return;
    imgEl.dataset.src = src;
    imgEl.style.opacity = '0.2';
    setTimeout(() => {
      imgEl.src = src;
      imgEl.style.opacity = '1';
    }, 180);
  }

  // ---------- Firecracker Theme: Rockets, Multi-Color Bursts & "LANGA" Sparkler Cracker ----------
  const ctx = els.fxCanvas.getContext('2d');
  let VW = window.innerWidth;
  let VH = window.innerHeight;
  let particles = [];
  let glitter = [];
  let nameTimer = 0;
  let rocketTimer = 0;
  let langaPoints = [];
  let nameFlashes = []; // { x, y, text, life, maxLife, fontSize }

  function buildLangaPoints() {
    const off = document.createElement('canvas');
    const ow = 460;
    const oh = 130;
    off.width = ow;
    off.height = oh;
    const octx = off.getContext('2d');
    octx.clearRect(0, 0, ow, oh);
    octx.fillStyle = '#ffffff';
    octx.font = '900 104px "Outfit", "Arial Black", sans-serif';
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillText('LANGA', ow / 2, oh / 2 + 4);
    const img = octx.getImageData(0, 0, ow, oh).data;
    const pts = [];
    const step = 6;
    for (let y = 0; y < oh; y += step) {
      for (let x = 0; x < ow; x += step) {
        if (img[(y * ow + x) * 4 + 3] > 140) {
          pts.push({ dx: x - ow / 2, dy: y - oh / 2 });
        }
      }
    }
    langaPoints = pts;
  }

  function resize() {
    VW = window.innerWidth;
    VH = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    els.fxCanvas.width = Math.round(VW * dpr);
    els.fxCanvas.height = Math.round(VH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();
  buildLangaPoints();

  const FW_COLORS_DARK = [
    '#ffdd44', '#ff8c1a', '#ff3b30', '#ff3d9a', '#38e8ff', '#fff6c2', '#a855f7', '#5cff9d'
  ];
  const FW_COLORS_LIGHT = [
    '#ff9900', '#ff2e7a', '#00a8e8', '#8e2de2', '#ff5722', '#e0a800', '#00c48c'
  ];

  // Fiery ascending rocket that explodes into either a cracker burst or the glowing word "LANGA"!
  function spawnNameRocket(tx, ty, scale = 1) {
    const safeX = Math.max(VW * 0.24, Math.min(VW * 0.76, tx));
    const safeY = Math.max(VH * 0.14, Math.min(VH * 0.36, ty));
    const sx = safeX + (Math.random() - 0.5) * 90;
    particles.push({
      kind: 'rocket',
      isName: true,
      x: sx,
      y: VH + 16,
      px: sx,
      py: VH + 16,
      vx: (safeX - sx) / 0.58,
      vy: (safeY - (VH + 16)) / 0.58,
      targetY: safeY,
      scale,
      color: '#ffdd55',
      life: 0,
      maxLife: 0.65
    });
  }

  function spawnRegularRocket() {
    const tx = VW * (0.1 + Math.random() * 0.8);
    const ty = VH * (0.1 + Math.random() * 0.38);
    const sx = tx + (Math.random() - 0.5) * 120;
    particles.push({
      kind: 'rocket',
      isName: false,
      x: sx,
      y: VH + 14,
      px: sx,
      py: VH + 14,
      vx: (tx - sx) / 0.52,
      vy: (ty - (VH + 14)) / 0.52,
      targetY: ty,
      scale: 1,
      color: FW_COLORS_DARK[Math.floor(Math.random() * FW_COLORS_DARK.length)],
      life: 0,
      maxLife: 0.6
    });
  }

  function spawnNameCracker(cx, cy, scale = 1) {
    if (!langaPoints.length) buildLangaPoints();
    const fitScale = Math.min((VW * 0.72) / 460, 1.15) * scale;
    const crackerCols = ['#fff8c4', '#ffdd44', '#ff9d1a', '#ff4d2e', '#ff3d8c'];

    // Center cracker flash bloom
    particles.push({
      kind: 'glow',
      x: cx,
      y: cy,
      r: 165 * fitScale,
      color: '#ff9d1a',
      life: 0,
      maxLife: 0.45,
      light: false
    });

    // Subtle fiery glow text halo right behind the sparks so "LANGA" reads crisply!
    nameFlashes.push({
      x: cx,
      y: cy,
      text: 'LANGA',
      life: 0,
      maxLife: 2.2,
      fontSize: Math.round(104 * fitScale)
    });

    // Firecracker spark particles forming every letter of "LANGA"!
    for (let i = 0; i < langaPoints.length; i++) {
      const pt = langaPoints[i];
      const tx = cx + pt.dx * fitScale;
      const ty = cy + pt.dy * fitScale;
      particles.push({
        kind: 'namespark',
        x: cx,
        y: cy,
        px: cx,
        py: cy,
        tx,
        ty,
        vx: (Math.random() - 0.5) * 40,
        vy: 0,
        sz: 1.9 + Math.random() * 2.1,
        phase: Math.random() * Math.PI * 2,
        color: crackerCols[i % crackerCols.length],
        life: 0,
        maxLife: 2.0 + Math.random() * 0.6
      });
    }

    // Ring of bonus golden sparks exploding around the word
    spawnBurst(cx, cy, false);
  }

  function spawnBurst(cx, cy, isLightBg = false) {
    const pal = isLightBg ? FW_COLORS_LIGHT : FW_COLORS_DARK;
    const c1 = pal[Math.floor(Math.random() * pal.length)];
    const c2 = pal[Math.floor(Math.random() * pal.length)];
    const rings = Math.random() < 0.45 ? 2 : 1;

    for (let r = 0; r < rings; r++) {
      const count = r === 0 ? 48 : 28;
      const baseSpd = r === 0 ? 90 + Math.random() * 145 : 48 + Math.random() * 80;
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const spd = baseSpd * (0.65 + Math.random() * 0.55);
        particles.push({
          x: cx,
          y: cy,
          px: cx,
          py: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          sz: r === 0 ? 2.2 + Math.random() * 2.4 : 1.9 + Math.random() * 2,
          color: i % 4 === 0 ? (isLightBg ? '#ffbf00' : '#fff8d6') : i % 2 === 0 ? c1 : c2,
          life: 0,
          maxLife: 1.0 + Math.random() * 0.75,
          light: isLightBg
        });
      }
    }

    // Center flash glow
    particles.push({
      kind: 'glow',
      x: cx,
      y: cy,
      r: 58,
      color: c1,
      life: 0,
      maxLife: 0.28,
      light: isLightBg
    });
  }

  function spawnGlitterShower(count = 26) {
    const cols = ['#ffd84d', '#fff099', '#ff9e42', '#ff5da2', '#70e4ff', '#d9a7ff'];
    for (let i = 0; i < count; i++) {
      glitter.push({
        x: Math.random() * VW,
        y: -15 - Math.random() * 120,
        vx: (Math.random() - 0.5) * 35,
        vy: 55 + Math.random() * 95,
        sz: 3 + Math.random() * 5.5,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 6,
        color: cols[i % cols.length],
        life: 0,
        maxLife: 6.5 + Math.random() * 3.5
      });
    }
  }

  // Seed initial falling golden confetti/glitter immediately
  for (let i = 0; i < 65; i++) {
    glitter.push({
      x: Math.random() * VW,
      y: Math.random() * VH,
      vx: (Math.random() - 0.5) * 30,
      vy: 42 + Math.random() * 82,
      sz: 3 + Math.random() * 5,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 5,
      color: ['#ffd84d', '#fff2a8', '#ff8cb8', '#68e1ff'][i % 4],
      life: Math.random() * 3,
      maxLife: 8.5 + Math.random() * 3
    });
  }

  function updateCanvas(dt, nowSec) {
    ctx.clearRect(0, 0, VW, VH);

    // Shimmering firecracker halo spelling "LANGA" inside the burst
    const nextNF = [];
    for (const nf of nameFlashes) {
      nf.life += dt;
      if (nf.life >= nf.maxLife) continue;
      const p = nf.life / nf.maxLife;
      const alpha = p < 0.14 ? p / 0.14 : Math.max(0, 1 - (p - 0.14) / 0.86);
      ctx.save();
      ctx.font = `900 ${nf.fontSize}px "Outfit", "Arial Black", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.globalAlpha = alpha * 0.88;
      ctx.shadowColor = '#ff7b00';
      ctx.shadowBlur = 32;
      ctx.strokeStyle = '#ffdd55';
      ctx.lineWidth = 2.5;
      ctx.strokeText(nf.text, nf.x, nf.y);
      ctx.fillStyle = '#fff5b8';
      ctx.globalAlpha = alpha * 0.42;
      ctx.fillText(nf.text, nf.x, nf.y);
      ctx.restore();
      nextNF.push(nf);
    }
    nameFlashes = nextNF;

    const nextP = [];
    for (const p of particles) {
      p.life += dt;
      if (p.life >= p.maxLife) continue;
      const a = 1 - p.life / p.maxLife;

      if (p.kind === 'rocket') {
        p.px = p.x;
        p.py = p.y;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        // Blazing rocket fuse trail
        ctx.save();
        ctx.strokeStyle = p.color;
        ctx.shadowColor = '#ff9900';
        ctx.shadowBlur = 14;
        ctx.lineWidth = p.isName ? 4 : 3;
        ctx.globalAlpha = 0.95;
        ctx.beginPath();
        ctx.moveTo(p.px - p.vx * 0.05, p.py - p.vy * 0.05);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.fillStyle = '#fffbe6';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.isName ? 4.5 : 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        if (Math.random() < 0.75) {
          nextP.push({
            x: p.x, y: p.y, px: p.x, py: p.y,
            vx: (Math.random() - 0.5) * 45, vy: 65 + Math.random() * 60,
            sz: 2, color: '#ffcf5c', life: 0, maxLife: 0.28, light: false
          });
        }
        if (p.y <= p.targetY || p.life >= p.maxLife - 0.04) {
          if (p.isName) spawnNameCracker(p.x, p.y, p.scale);
          else spawnBurst(p.x, p.y, false);
          continue;
        }
      } else if (p.kind === 'namespark') {
        p.px = p.x;
        p.py = p.y;
        const prog = p.life / p.maxLife;
        if (prog < 0.28) {
          // Explode outward fast into the "LANGA" shape
          const pull = 9.5 * dt;
          p.x += (p.tx - p.x) * Math.min(1, pull);
          p.y += (p.ty - p.y) * Math.min(1, pull);
        } else if (prog < 0.68) {
          // Shimmer & crackle while holding "LANGA" clearly readable!
          p.x = p.tx + Math.sin(nowSec * 14 + p.phase) * 1.4;
          p.y = p.ty + Math.cos(nowSec * 12 + p.phase) * 1.4;
        } else {
          // Drop away as glowing ember rain
          p.vy += 170 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
        }
        const twinkle = 0.6 + 0.4 * Math.sin(nowSec * 22 + p.phase);
        ctx.save();
        ctx.globalAlpha = a * twinkle;
        ctx.fillStyle = p.color;
        ctx.shadowColor = '#ff8c00';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.sz * 0.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (p.kind === 'glow') {
        const rad = p.r * (0.4 + 0.9 * (p.life / p.maxLife));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
        g.addColorStop(0, p.light ? p.color : '#fffbe0');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.save();
        ctx.globalAlpha = a * (p.light ? 0.35 : 0.65);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        p.px = p.x;
        p.py = p.y;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 105 * dt;
        p.vx *= 0.97;

        ctx.save();
        ctx.globalAlpha = a * (p.light ? 0.85 : 0.95);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.sz;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.fillStyle = p.light ? p.color : '#fffdf0';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.sz * 0.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      nextP.push(p);
    }
    particles = nextP;

    // Falling golden sparkles & confetti rain across foreground
    const nextG = [];
    for (const g of glitter) {
      g.life += dt;
      if (g.life >= g.maxLife || g.y > VH + 30) continue;
      g.x += (g.vx + Math.sin(nowSec * 1.4 + g.phase) * 20) * dt;
      g.y += g.vy * dt;
      g.rot += g.vrot * dt;
      const a = Math.min(1, (1 - g.life / g.maxLife) * 1.4) * (0.65 + 0.35 * Math.sin(nowSec * 5 + g.phase));
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(g.rot);
      ctx.globalAlpha = a;
      ctx.fillStyle = g.color;
      ctx.fillRect(-g.sz / 2, -g.sz / 3, g.sz, g.sz * 0.62);
      ctx.restore();
      nextG.push(g);
    }
    glitter = nextG;
  }

  // ---------- Joyful Telugu-Inspired Mohanam Raga Music + Real MP3 Support ----------
  const HZ = {
    C3: 130.81, G3: 196.0, A3: 220.0,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0,
    C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0
  };

  const MELODY = [
    HZ.C5, HZ.D5, HZ.E5, 0, HZ.G5, HZ.E5, HZ.D5, HZ.E5,
    HZ.A5, HZ.G5, HZ.E5, 0, HZ.D5, HZ.E5, HZ.G5, 0,
    HZ.E5, HZ.D5, HZ.C5, 0, HZ.D5, HZ.E5, HZ.G5, HZ.A5,
    HZ.G5, HZ.E5, HZ.D5, HZ.C5, HZ.D5, 0, HZ.C5, 0
  ];

  const music = {
    ctx: null,
    master: null,
    timer: 0,
    step: 0,
    started: false,

    ensure() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = audioEnabled ? 0.46 : 0;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      this.started = true;
    },

    sync() {
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(audioEnabled ? 0.46 : 0, this.ctx.currentTime, 0.06);
      }
      if (customAudio) {
        customAudio.muted = !audioEnabled;
        if (audioEnabled && !isPaused) customAudio.play().catch(() => {});
        else if (isPaused) customAudio.pause();
      }
      els.btnMusic.classList.toggle('muted', !audioEnabled);
      els.btnMusic.textContent = audioEnabled ? '♫' : '✕';
    },

    flute(freq, dur, vol = 0.14) {
      if (!this.ctx || !this.master || !audioEnabled || !freq) return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, t);
      const lfo = this.ctx.createOscillator();
      const lg = this.ctx.createGain();
      lfo.frequency.value = 5.4;
      lg.gain.value = freq * 0.008;
      lfo.connect(lg);
      lg.connect(o.frequency);
      lfo.start(t);
      lfo.stop(t + dur + 0.05);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(this.master);
      o.start(t);
      o.stop(t + dur + 0.06);
    },

    veena(freq, dur = 0.34, vol = 0.1) {
      if (!this.ctx || !this.master || !audioEnabled || !freq) return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const f = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      o.type = 'sawtooth';
      f.type = 'lowpass';
      f.frequency.setValueAtTime(2100, t);
      f.frequency.exponentialRampToValueAtTime(480, t + dur);
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(f);
      f.connect(g);
      g.connect(this.master);
      o.start(t);
      o.stop(t + dur + 0.05);
    },

    dholak(low = true, vol = 0.28) {
      if (!this.ctx || !this.master || !audioEnabled) return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(low ? 155 : 285, t);
      o.frequency.exponentialRampToValueAtTime(low ? 62 : 165, t + 0.14);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g);
      g.connect(this.master);
      o.start(t);
      o.stop(t + 0.24);
    },

    tick(dt) {
      if (!this.started || customAudio || !audioEnabled || isPaused) return;
      if (!this.ctx || this.ctx.state !== 'running') return;
      this.timer += dt;
      if (this.timer >= 0.28) {
        this.timer = 0;
        const s = this.step % MELODY.length;
        const n = MELODY[s];
        if (n) this.flute(n, 0.45, 0.13);
        if (s % 2 === 0) this.veena(n ? n * 0.5 : HZ.C4, 0.25, 0.08);
        if (s % 4 === 0) this.dholak(true, 0.28);
        else if (s % 4 === 2) this.dholak(false, 0.16);
        this.step++;
      }
    }
  };

  // ---------- Audio: Default to user's song (end part, looped smoothly!) ----------
  let songStartSec = 0; // computed from duration so playback starts at the end section
  let songReadySeeked = false;

  function applyEndPartStart(audio) {
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    // Use the climactic end section (~last 38s, or last 42% if the track is shorter)
    songStartSec = audio.duration > 55
      ? Math.max(0, audio.duration - 38)
      : Math.max(0, audio.duration * 0.58);
    if (!songReadySeeked || audio.currentTime < songStartSec - 0.5) {
      songReadySeeked = true;
      try {
        audio.currentTime = songStartSec;
      } catch {
        // Ignore seek error before ready
      }
    }
  }

  function setSong(url, label, useEndPart = false) {
    if (customAudio) {
      customAudio.pause();
      if (customAudio.src.startsWith('blob:')) URL.revokeObjectURL(customAudio.src);
    }
    songStartSec = 0;
    songReadySeeked = !useEndPart;

    const audio = new Audio(url);
    audio.preload = 'auto';
    audio.loop = !useEndPart;
    audio.volume = 0.92;
    audio.muted = !audioEnabled;

    if (useEndPart) {
      audio.addEventListener('loadedmetadata', () => applyEndPartStart(audio));
      audio.addEventListener('ended', () => {
        audio.currentTime = songStartSec;
        if (audioEnabled && !isPaused) audio.play().catch(() => {});
      });
    }

    customAudio = audio;
    els.songChipLabel.textContent = label.slice(0, 22);
    if (audioEnabled && !isPaused && music.started) {
      if (useEndPart) applyEndPartStart(audio);
      audio.play().catch(() => {});
    }
  }

  // Load the user's provided song right away (full song, starts when user taps!)
  setSong('assets/audio/langa-song.mp3', 'Langa Song', false);

  function startExperience() {
    if (hasStarted) return;
    hasStarted = true;
    isPaused = false;
    els.btnPause.textContent = '⏸';
    els.tapOverlay.classList.add('hidden-start');
    music.ensure();
    if (customAudio && audioEnabled) {
      customAudio.currentTime = 0;
      customAudio.play().catch(() => {});
    }
    chapterIdx = 0;
    chapterElapsed = 0;
    goToChapter(0);
    // Launch a giant "LANGA" firecracker right when they tap!
    spawnNameRocket(VW * 0.5, VH * 0.24, 1.15);
  }

  // Click/tap anywhere during playback to launch a live "LANGA" firecracker right there!
  window.addEventListener('pointerdown', (e) => {
    if (!hasStarted) return;
    if (e.target.closest('button, label, input, .dot')) return;
    spawnNameRocket(e.clientX, Math.min(e.clientY, VH * 0.42), 0.95);
  });

  // Tap button (or tapping the overlay photo itself) starts the video + song!
  els.btnTapStart.addEventListener('click', (e) => {
    e.stopPropagation();
    startExperience();
  });
  els.tapOverlay.addEventListener('click', startExperience);

  // ---------- Main Animation Loop ----------
  function loop(ts) {
    if (lastTs === null) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    const ch = CHAPTERS[chapterIdx];

    if (!isPaused) {
      chapterElapsed += dt;
      if (chapterElapsed >= ch.duration) {
        goToChapter(chapterIdx + 1);
      }

      // Continuous lush crackers & fireworks across the entire sky!
      fwTimer += dt;
      if (fwTimer >= ch.fwRate) {
        fwTimer = 0;
        const cx = VW * (0.12 + Math.random() * 0.76);
        const cy = VH * (0.1 + Math.random() * 0.48);
        spawnBurst(cx, cy, false);
      }

      // Ascending firecracker rockets with blazing trails
      rocketTimer += dt;
      if (rocketTimer >= 1.35) {
        rocketTimer = 0;
        spawnRegularRocket();
      }

      // Periodic giant "LANGA" firecracker bursting across the sky!
      nameTimer += dt;
      if (nameTimer >= 5.2) {
        nameTimer = 0;
        spawnNameRocket(VW * (0.34 + Math.random() * 0.32), VH * (0.18 + Math.random() * 0.14), 1.0);
      }

      // Continuous shimmering confetti & glitter rain!
      confettiTimer += dt;
      if (confettiTimer >= 0.45) {
        confettiTimer = 0;
        spawnGlitterShower(8);
      }

      // Gently change the two glowing corner orb photos every 3.5s so images stay lively!
      orbCycleTimer += dt;
      if (orbCycleTimer >= 3.5) {
        orbCycleTimer = 0;
        orbCycleIdx = (orbCycleIdx + 1) % ALL_PHOTOS.length;
        swapOrb(els.orbLeftImg, ALL_PHOTOS[orbCycleIdx]);
        swapOrb(els.orbRightImg, ALL_PHOTOS[(orbCycleIdx + 5) % ALL_PHOTOS.length]);
      }

      music.tick(dt);
    }

    updateCanvas(dt, ts / 1000);
    requestAnimationFrame(loop);
  }

  // ---------- Controls ----------
  els.btnMusic.addEventListener('click', (e) => {
    e.stopPropagation();
    music.ensure();
    if (customAudio && customAudio.paused && audioEnabled && !isPaused) {
      applyEndPartStart(customAudio);
      customAudio.play().catch(() => {});
      return;
    }
    audioEnabled = !audioEnabled;
    music.sync();
  });

  els.inpSong.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    music.ensure();
    setSong(URL.createObjectURL(file), file.name.replace(/\.[^.]+$/, ''));
    e.target.value = '';
  });

  els.btnPause.addEventListener('click', (e) => {
    e.stopPropagation();
    isPaused = !isPaused;
    els.btnPause.textContent = isPaused ? '▶' : '⏸';
    music.sync();
  });

  els.btnFullscreen.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      els.btnPause.click();
    } else if (e.key === 'ArrowRight') goToChapter(chapterIdx + 1);
    else if (e.key === 'ArrowLeft') goToChapter(chapterIdx - 1);
    else if (e.key.toLowerCase() === 'm') els.btnMusic.click();
    else if (e.key.toLowerCase() === 'f') els.btnFullscreen.click();
  });

  // Init instantly — full celebration right from frame 1!
  buildDots();
  goToChapter(0);
  requestAnimationFrame(loop);
})();
