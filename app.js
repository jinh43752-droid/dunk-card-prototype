/* ==========================================================================
   暴扣卡 · NBA 球星卡交互体验原型引擎
   功能：双屏路由 / 实时筛选 / 物理手势滑撕卡包 / 3D 全息球星卡翻牌与检视 /
        粒子特效 / WebAudio 撕包音效 / 换箱 / 口令兑换 / 福利房 / 个人卡册
   ========================================================================== */

(() => {
  'use strict';

  // ==================== 1. DATA CATALOG ====================
  const STAR_CARDS = [
    {
      id: 'lebron-gold',
      name: '詹姆斯 · 金签',
      shortName: '詹姆斯·金签',
      tag: '1/1 金签',
      tagClass: 'gold',
      tier: 'gold',
      series: '24-25 帕尼尼国宝 · 限量 1/1 亲签',
      price: 12800,
      weight: 4,
      img: 'assets/card-lebron.webp'
    },
    {
      id: 'curry-patch',
      name: '库里 · 电光切',
      shortName: '库里·电光切',
      tag: '球衣切',
      tagClass: 'blue',
      tier: 'ssr',
      series: '24-25 Mosaic 电光折射 · 落场球衣切片',
      price: 3600,
      weight: 14,
      img: 'assets/card-curry.webp'
    },
    {
      id: 'wemby-rc',
      name: '文班 · 新秀折',
      shortName: '文班·新秀折',
      tag: '新秀 RC',
      tagClass: 'red',
      tier: 'sr',
      series: '24-25 Prizm 新秀折射 · 银光特卡',
      price: 1980,
      weight: 22,
      img: 'assets/card-wemby.webp'
    },
    {
      id: 'ant-dunk',
      name: '华子 · 暴扣特',
      shortName: '华子·暴扣特',
      tag: '限量特卡',
      tagClass: 'purple',
      tier: 'sr',
      series: '24-25 暴扣时刻 · 限量编号 /49',
      price: 680,
      weight: 28,
      img: 'assets/card-ant.webp'
    },
    {
      id: 'luka-sp',
      name: '东契奇 · 银折',
      shortName: '东契奇·银折',
      tag: '银折 SP',
      tagClass: 'silver',
      tier: 'r',
      series: '24-25 Prizm Silver · 全明星银折',
      price: 420,
      weight: 32,
      img: 'assets/card-luka.webp'
    }
  ];

  const INITIAL_PACKS = [
    {
      id: 'chosen-one',
      name: 'The Chosen One',
      titleDisplay: 'THE CHOSEN ONE',
      sub: '帕尼尼国宝 · 签字保底',
      detailSub: '帕尼尼国宝 · 24-25 至尊臻藏箱',
      watermark: 'CHOSEN ONE',
      tag: '1/1 金签',
      tagHot: true,
      cardsPerPack: 6,
      hitRateLabel: '1/1 金签 0.12%',
      price: 198,
      prices: { 1: 198, 3: 580, 5: 950, 10: 1890 },
      remain: 18,
      total: 60,
      autosLeft: 2,
      boxNo: 24,
      boxTotal: 99,
      categories: ['all', 'nt', 'auto'],
      img: 'assets/pack-obsidian.webp',
      cardArt: 'assets/pack-obsidian.webp',
      heroTag: '24-25 首发',
      heroTagSub: 'HOBBY BOX',
      heroMeta: '含 1/1 詹姆斯金签 · 余 18/60 包',
      heroPeek: 'assets/card-lebron.webp'
    },
    {
      id: 'mosaic-24',
      name: 'Mosaic 24-25',
      titleDisplay: 'MOSAIC 24-25',
      sub: '电光折射 · 库里球衣切',
      detailSub: '帕尼尼电光马赛克 · 球衣切片箱',
      watermark: 'MOSAIC 24',
      tag: '球衣签字',
      tagHot: false,
      cardsPerPack: 5,
      hitRateLabel: '球衣切 2.4%',
      price: 128,
      prices: { 1: 128, 3: 370, 5: 600, 10: 1180 },
      remain: 36,
      total: 60,
      autosLeft: 3,
      boxNo: 41,
      boxTotal: 99,
      categories: ['all', 'prizm', 'auto'],
      img: 'assets/pack-mosaic.webp',
      cardArt: 'assets/pack-mosaic.webp',
      heroTag: '电光新品',
      heroTagSub: 'PRIZM SERIES',
      heroMeta: '含库里落场球衣切 · 余 36/60 包',
      heroPeek: 'assets/card-curry.webp'
    },
    {
      id: 'prizm-rookie',
      name: 'Prizm Rookie 24',
      titleDisplay: 'PRIZM ROOKIE',
      sub: '新秀彩虹折 · 文班特卡',
      detailSub: '帕尼尼 Prizm · 24-25 新秀折射箱',
      watermark: 'PRIZM RC',
      tag: '新秀 RC',
      tagHot: true,
      cardsPerPack: 6,
      hitRateLabel: '新秀银折 6.8%',
      price: 168,
      prices: { 1: 168, 3: 488, 5: 798, 10: 1560 },
      remain: 22,
      total: 60,
      autosLeft: 2,
      boxNo: 12,
      boxTotal: 99,
      categories: ['all', 'prizm'],
      img: 'assets/pack-row2-left.webp',
      cardArt: 'assets/pack-row2-left.webp',
      heroTag: '新秀专场',
      heroTagSub: 'ROOKIE CLASS',
      heroMeta: '含文班亚马新秀折射 · 余 22/60 包',
      heroPeek: 'assets/card-wemby.webp'
    },
    {
      id: 'crown-auto',
      name: 'Crown Auto 24',
      titleDisplay: 'CROWN AUTO',
      sub: '皇冠剪裁 · 签名保底箱',
      detailSub: '帕尼尼皇冠 · 限量编号签字箱',
      watermark: 'CROWN AUTO',
      tag: '限量签字',
      tagHot: false,
      cardsPerPack: 5,
      hitRateLabel: '亲笔签字 4.5%',
      price: 228,
      prices: { 1: 228, 3: 660, 5: 1080, 10: 2100 },
      remain: 11,
      total: 60,
      autosLeft: 2,
      boxNo: 8,
      boxTotal: 99,
      categories: ['all', 'nt', 'auto'],
      img: 'assets/pack-row2-right.webp',
      cardArt: 'assets/pack-row2-right.webp',
      heroTag: '尾箱捡漏',
      heroTagSub: 'LIMITED BOX',
      heroMeta: '仅余 11 包含 2 签 · 随时爆金',
      heroPeek: 'assets/card-ant.webp'
    }
  ];

  const BOX_PRESETS = [
    { no: 7, remain: 56, total: 60, autos: 4, badge: '全新刚开' },
    { no: 18, remain: 34, total: 60, autos: 3, badge: '稳健中箱' },
    { no: 24, remain: 18, total: 60, autos: 2, badge: '热门主推' },
    { no: 52, remain: 12, total: 60, autos: 2, badge: '高概率尾箱' },
    { no: 66, remain: 7, total: 60, autos: 1, badge: '极速捡漏' },
    { no: 88, remain: 48, total: 60, autos: 3, badge: '欧皇吉号' }
  ];

  const INITIAL_TICKER = [
    { user: '欧皇_Kobe24', hit: '1/1 詹姆斯金签', time: '刚刚', img: 'assets/card-lebron.webp' },
    { user: '湾区三分手', hit: '库里 · 电光切', time: '12秒前', img: 'assets/card-curry.webp' },
    { user: '圣城斑马粉', hit: '文班 · 新秀折', time: '38秒前', img: 'assets/card-wemby.webp' },
    { user: '明尼苏达狼王', hit: '华子 · 暴扣特', time: '1分钟前', img: 'assets/card-ant.webp' }
  ];

  // ==================== 2. APP STATE ====================
  const state = {
    screen: 'home',
    coins: 2480,
    activeCategory: 'all',
    heroSlide: 0,
    currentPackId: 'chosen-one',
    selectedQty: 3,
    soundEnabled: true,
    turboMode: false,
    redeemedCodes: new Set(),
    welfareClaimed: false,
    packs: JSON.parse(JSON.stringify(INITIAL_PACKS)),
    tickerFeed: [...INITIAL_TICKER],
    tickerIdx: 0,
    pullHistory: [
      { user: '欧皇_Kobe24', card: STAR_CARDS[0], time: '2分钟前', packName: 'The Chosen One' },
      { user: '湾区三分手', card: STAR_CARDS[1], time: '5分钟前', packName: 'The Chosen One' },
      { user: '暴扣收藏家', card: STAR_CARDS[2], time: '9分钟前', packName: 'The Chosen One' }
    ],
    collection: [],
    // Reveal session
    revealQueue: [],
    revealIndex: 0,
    revealFlipped: false,
    isTearing: false,
    unreadNotifs: true
  };

  // ==================== 3. WEB AUDIO SYNTH ====================
  let audioCtx = null;
  function getAudio() {
    if (!state.soundEnabled) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playClick(freq = 520, dur = 0.04) {
    const ctx = getAudio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.5, ctx.currentTime + dur);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  }

  function playFoilTick(progress) {
    const ctx = getAudio();
    if (!ctx) return;
    const len = Math.floor(ctx.sampleRate * 0.035);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.45));
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2600 + progress * 2400;
    filter.Q.value = 1.6;
    const gain = ctx.createGain();
    gain.gain.value = 0.14;
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start();
  }

  function playTearBurst() {
    const ctx = getAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Ripping foil noise burst
    const len = Math.floor(ctx.sampleRate * 0.24);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.38));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1600;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.24, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    noise.connect(hp).connect(nGain).connect(ctx.destination);
    noise.start(now);

    // Arena sub impact
    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.32);
    oGain.gain.setValueAtTime(0.28, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    osc.connect(oGain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.35);
  }

  function playChime(isGold) {
    const ctx = getAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = isGold ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [440, 554.37, 659.25];
    notes.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = isGold ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.055);
      gain.gain.setValueAtTime(0.001, now + idx * 0.055);
      gain.gain.linearRampToValueAtTime(isGold ? 0.14 : 0.09, now + idx * 0.055 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.45);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 0.48);
    });
  }

  // ==================== 4. DOM REFS ====================
  const $ = (id) => document.getElementById(id);
  const el = {
    screenHome: $('screenHome'),
    screenDetail: $('screenDetail'),
    quickHomeBtn: $('quickHomeBtn'),
    quickDetailBtn: $('quickDetailBtn'),
    quickCollectionBtn: $('quickCollectionBtn'),
    homeCoinVal: $('homeCoinVal'),
    detailCoinVal: $('detailCoinVal'),
    packGrid: $('packGrid'),
    filterPills: $('filterPills'),
    heroCard: $('heroCard'),
    heroTag: $('heroTag'),
    heroTagSub: $('heroTagSub'),
    heroTitle: $('heroTitle'),
    heroSub: $('heroSub'),
    heroMeta: $('heroMeta'),
    heroPackImg: $('heroPackImg'),
    heroCardPeek: $('heroCardPeek'),
    heroDots: $('heroDots'),
    liveTrack: $('liveTrack'),
    liveUser: $('liveUser'),
    liveHit: $('liveHit'),
    liveTime: $('liveTime'),
    liveThumb: $('liveThumb'),
    bellDot: $('bellDot'),
    collectionCountBadge: $('collectionCountBadge'),
    // Detail
    detailTitle: $('detailTitle'),
    detailSubtitle: $('detailSubtitle'),
    detailHitRate: $('detailHitRate'),
    poolCardsRow: $('poolCardsRow'),
    stageWatermark: $('stageWatermark'),
    stageBoxNum: $('stageBoxNum'),
    stageCardsPerPack: $('stageCardsPerPack'),
    pack3dWrapper: $('pack3dWrapper'),
    pack3dInner: $('pack3dInner'),
    packTopStrip: $('packTopStrip'),
    packTopImg: $('packTopImg'),
    packBodyLayer: $('packBodyLayer'),
    packBodyImg: $('packBodyImg'),
    packFoilGlare: $('packFoilGlare'),
    packSeamGlow: $('packSeamGlow'),
    tearZone: $('tearZone'),
    tearProgressBar: $('tearProgressBar'),
    tearPill: $('tearPill'),
    tearPillText: $('tearPillText'),
    tearThumb: $('tearThumb'),
    detailBoxSegments: $('detailBoxSegments'),
    detailBoxStatus: $('detailBoxStatus'),
    switchBoxLabel: $('switchBoxLabel'),
    qtyGrid: $('qtyGrid'),
    toggleTurboBtn: $('toggleTurboBtn'),
    turboLabel: $('turboLabel'),
    // Overlays
    revealOverlay: $('revealOverlay'),
    revealFlash: $('revealFlash'),
    fxCanvas: $('fxCanvas'),
    revealStage: $('revealStage'),
    revealCounter: $('revealCounter'),
    revealSkipBtn: $('revealSkipBtn'),
    revealRays: $('revealRays'),
    revealCard3d: $('revealCard3d'),
    revealCardFront: $('revealCardFront'),
    revealCardImg: $('revealCardImg'),
    revealHoloSheen: $('revealHoloSheen'),
    revealRarityTag: $('revealRarityTag'),
    revealCardName: $('revealCardName'),
    revealCardVal: $('revealCardVal'),
    revealHint: $('revealHint'),
    revealSummary: $('revealSummary'),
    summaryTitle: $('summaryTitle'),
    summaryValue: $('summaryValue'),
    summaryGrid: $('summaryGrid'),
    // Inspector
    cardInspectOverlay: $('cardInspectOverlay'),
    inspectCard3d: $('inspectCard3d'),
    inspectCardImg: $('inspectCardImg'),
    inspectHoloSheen: $('inspectHoloSheen'),
    inspectBadge: $('inspectBadge'),
    inspectName: $('inspectName'),
    inspectSeries: $('inspectSeries'),
    inspectPrice: $('inspectPrice'),
    // Sheet
    sheetOverlay: $('sheetOverlay'),
    sheetTitle: $('sheetTitle'),
    sheetBody: $('sheetBody'),
    toast: $('toast')
  };

  // ==================== 5. UTILITIES ====================
  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.toast.hidden = true; }, 2200);
  }

  function fmtNum(n) {
    return n.toLocaleString('en-US');
  }

  function getPack(id = state.currentPackId) {
    return state.packs.find((p) => p.id === id) || state.packs[0];
  }

  function syncCoins() {
    const str = fmtNum(state.coins);
    el.homeCoinVal.textContent = str;
    el.detailCoinVal.textContent = str;
  }

  function syncCollectionBadge() {
    if (state.collection.length > 0) {
      el.collectionCountBadge.textContent = state.collection.length;
      el.collectionCountBadge.hidden = false;
    } else {
      el.collectionCountBadge.hidden = true;
    }
  }

  // ==================== 6. ROUTING ====================
  function goScreen(target, packId = null) {
    if (packId) state.currentPackId = packId;
    state.screen = target;
    el.screenHome.classList.toggle('active', target === 'home');
    el.screenDetail.classList.toggle('active', target === 'detail');
    el.quickHomeBtn.classList.toggle('active', target === 'home');
    el.quickDetailBtn.classList.toggle('active', target === 'detail');

    if (target === 'detail') {
      renderDetail();
      resetTearUI();
    } else {
      renderPackGrid();
      renderHero();
    }
    playClick(target === 'detail' ? 620 : 460, 0.045);
  }

  // ==================== 7. HOME RENDERING ====================
  function renderHero() {
    const slides = state.packs.slice(0, 3);
    const p = slides[state.heroSlide % slides.length];
    el.heroTag.textContent = p.heroTag;
    el.heroTagSub.textContent = p.heroTagSub;
    el.heroTitle.textContent = p.titleDisplay;
    el.heroSub.textContent = p.sub;
    el.heroMeta.textContent = `含顶级特卡 · 余 ${p.remain}/${p.total} 包`;
    el.heroPackImg.src = p.img;
    el.heroCardPeek.src = p.heroPeek;

    el.heroDots.querySelectorAll('.hero-dot').forEach((d, idx) => {
      d.classList.toggle('active', idx === state.heroSlide % slides.length);
    });
  }

  function renderPackGrid() {
    const filtered = state.packs.filter((p) => p.categories.includes(state.activeCategory));
    el.packGrid.innerHTML = filtered.map((p) => {
      const filledSegs = Math.max(1, Math.round((p.remain / p.total) * 8));
      const isHot = p.remain <= 22;
      let segHtml = '';
      for (let i = 0; i < 8; i++) {
        const cls = i < filledSegs ? (isHot ? 'mini-seg hot' : 'mini-seg dark') : 'mini-seg';
        segHtml += `<span class="${cls}"></span>`;
      }
      return `
        <article class="pack-card" data-pack-id="${p.id}">
          <div class="pack-window">
            <span class="pack-badge-left ${p.tagHot ? '' : 'dark'}">${p.tag}</span>
            <span class="pack-badge-right">${p.cardsPerPack}张/包</span>
            <img src="${p.cardArt}" alt="${p.name}" />
          </div>
          <div class="pack-card-body">
            <div class="pack-card-name">${p.name}</div>
            <div class="pack-card-sub">${p.sub}</div>
            <div class="pack-card-progress">
              <div class="mini-segments">${segHtml}</div>
              <span class="pack-remain ${isHot ? '' : 'normal'}">余 ${p.remain}/${p.total}</span>
            </div>
            <div class="pack-card-foot">
              <span class="pack-price"><small>¥</small>${p.price}</span>
              <span class="pack-open-btn ${isHot ? 'hot' : ''}">
                开拆
                <svg width="4" height="7" viewBox="0 0 5 8" fill="none"><path d="M1 1.5L3.5 4L1 6.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    el.packGrid.querySelectorAll('.pack-card').forEach((card) => {
      card.addEventListener('click', () => {
        goScreen('detail', card.dataset.packId);
      });
    });
  }

  function rotateTicker() {
    if (state.tickerFeed.length === 0) return;
    el.liveTrack.classList.add('swapping');
    setTimeout(() => {
      state.tickerIdx = (state.tickerIdx + 1) % state.tickerFeed.length;
      const item = state.tickerFeed[state.tickerIdx];
      el.liveUser.textContent = item.user;
      el.liveHit.textContent = item.hit;
      el.liveTime.textContent = item.time;
      el.liveThumb.src = item.img;
      el.liveTrack.classList.remove('swapping');
    }, 240);
  }

  // ==================== 8. DETAIL RENDERING ====================
  function renderDetail() {
    const p = getPack();
    el.detailTitle.textContent = p.titleDisplay;
    el.detailSubtitle.textContent = p.detailSub;
    el.detailHitRate.textContent = p.hitRateLabel;
    el.stageWatermark.textContent = p.watermark;
    el.stageBoxNum.textContent = String(p.boxNo).padStart(3, '0');
    el.stageCardsPerPack.textContent = `${p.cardsPerPack} CARDS`;
    el.packTopImg.src = p.img;
    el.packBodyImg.src = p.img;
    el.switchBoxLabel.textContent = `换箱 ${String(p.boxNo).padStart(2, '0')}/${p.boxTotal}`;

    // Pool mini cards
    el.poolCardsRow.innerHTML = STAR_CARDS.map((c) => `
      <button class="pool-mini-card ${c.tier === 'gold' ? 'tier-gold' : ''}" data-card-id="${c.id}">
        <img src="${c.img}" alt="${c.name}" />
        <div class="pool-mini-scrim"></div>
        <span class="pool-mini-tag ${c.tagClass}">${c.tag}</span>
        <div class="pool-mini-info">
          <div class="pool-mini-name">${c.shortName}</div>
          <div class="pool-mini-price">¥${fmtNum(c.price)}</div>
        </div>
      </button>
    `).join('');

    el.poolCardsRow.querySelectorAll('.pool-mini-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = STAR_CARDS.find((x) => x.id === btn.dataset.cardId);
        if (card) openCardInspector(card);
      });
    });

    // Box HUD segments
    const filled = Math.max(1, Math.round((p.remain / p.total) * 10));
    let segs = '';
    for (let i = 0; i < 10; i++) {
      segs += `<span class="hud-seg ${i < filled ? 'filled' : ''}"></span>`;
    }
    el.detailBoxSegments.innerHTML = segs;
    el.detailBoxStatus.textContent = `余 ${p.remain}/${p.total} 包 · 含 ${p.autosLeft} 张签字`;

    // Quantity prices & active state
    el.qtyGrid.querySelectorAll('.qty-key').forEach((btn) => {
      const q = Number(btn.dataset.qty);
      btn.classList.toggle('active', q === state.selectedQty);
      const priceEl = btn.querySelector('[data-price-key]');
      if (priceEl) priceEl.textContent = `¥${fmtNum(p.prices[q])}`;
    });

    updateTearLabel();
    syncCoins();
  }

  function updateTearLabel() {
    const qtyText = state.selectedQty === 10 ? '端盒 10 包' : `${state.selectedQty} 包`;
    el.tearPillText.textContent = `向右滑动撕开 ${qtyText}`;
  }

  // ==================== 9. 3D PACK TILT & PHYSICAL TEAR GESTURE ====================
  function resetTearUI() {
    state.isTearing = false;
    el.pack3dInner.classList.remove('dragging', 'tearing');
    el.packTopStrip.classList.remove('torn-away');
    el.packBodyLayer.classList.remove('bursting');
    el.packTopStrip.style.transform = '';
    el.packTopStrip.style.opacity = '1';
    el.packSeamGlow.style.opacity = '0';
    el.tearProgressBar.style.width = '0%';
    el.tearThumb.style.left = '6px';
    el.tearThumb.style.opacity = '1';
    el.tearPill.style.opacity = '1';
    el.pack3dInner.style.transform = '';
  }

  function bindPackInteractions() {
    // Subtle 3D gyro/mouse tilt over the pack body
    el.pack3dWrapper.addEventListener('pointermove', (e) => {
      if (state.isTearing || e.target.closest('#tearZone')) return;
      const rect = el.pack3dWrapper.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      el.pack3dInner.style.transform = `rotateY(${nx * 16}deg) rotateX(${-ny * 12}deg)`;
      el.packFoilGlare.style.opacity = '0.75';
      el.packFoilGlare.style.transform = `translate(${nx * 24}px, ${ny * 16}px)`;
    });

    el.pack3dWrapper.addEventListener('pointerleave', () => {
      if (state.isTearing) return;
      el.pack3dInner.style.transform = '';
      el.packFoilGlare.style.opacity = '0';
    });

    // Real horizontal slide-to-tear gesture on the foil seal
    let startX = 0;
    let dragActive = false;
    let maxTravel = 190;
    let currentProgress = 0;
    let lastSoundStep = 0;
    let moved = false;

    el.tearZone.addEventListener('pointerdown', (e) => {
      if (state.isTearing) return;
      e.preventDefault();
      el.tearZone.setPointerCapture(e.pointerId);
      dragActive = true;
      moved = false;
      currentProgress = 0;
      lastSoundStep = 0;
      startX = e.clientX;
      maxTravel = Math.max(150, el.tearZone.clientWidth - 40);
      el.pack3dInner.classList.add('dragging');
      el.pack3dInner.style.transform = 'scale(1.02)';
      playFoilTick(0.1);
    });

    el.tearZone.addEventListener('pointermove', (e) => {
      if (!dragActive || state.isTearing) return;
      const dx = Math.max(0, e.clientX - startX);
      if (dx > 6) moved = true;
      currentProgress = Math.min(1, dx / maxTravel);

      // Update visual tear indicators
      const thumbX = 6 + currentProgress * maxTravel;
      el.tearThumb.style.left = `${thumbX}px`;
      el.tearProgressBar.style.width = `${currentProgress * 92}%`;
      el.tearPill.style.opacity = String(Math.max(0, 1 - currentProgress * 1.9));

      // Physically peel and lift the top silver foil strip!
      const peelDeg = currentProgress * 16;
      const peelY = -currentProgress * 11;
      const peelX = currentProgress * 14;
      el.packTopStrip.style.transform = `translate(${peelX}px, ${peelY}px) rotate(${peelDeg}deg)`;
      el.packSeamGlow.style.opacity = String(Math.min(1, currentProgress * 1.35));

      // Foil crackle sound at discrete progress notches
      const step = Math.floor(currentProgress * 8);
      if (step > lastSoundStep) {
        lastSoundStep = step;
        playFoilTick(currentProgress);
      }

      // Trigger full tear past 72%
      if (currentProgress >= 0.72) {
        dragActive = false;
        triggerPackOpen();
      }
    });

    const handleRelease = () => {
      if (!dragActive || state.isTearing) return;
      dragActive = false;
      if (!moved) {
        // Gentle tap guidance
        el.tearPill.classList.remove('pulse');
        void el.tearPill.offsetWidth;
        el.tearPill.classList.add('pulse');
        showToast('按住顶部银箔向右滑动即可撕开卡包 →');
        playClick(420, 0.04);
      }
      resetTearUI();
    };

    el.tearZone.addEventListener('pointerup', handleRelease);
    el.tearZone.addEventListener('pointercancel', handleRelease);
  }

  // ==================== 10. UNBOXING & CARD REVEAL ENGINE ====================
  function drawCards(qty) {
    const results = [];
    for (let i = 0; i < qty; i++) {
      // Weighted draw
      const totalW = STAR_CARDS.reduce((s, c) => s + c.weight, 0);
      let r = Math.random() * totalW;
      let picked = STAR_CARDS[STAR_CARDS.length - 1];
      for (const c of STAR_CARDS) {
        r -= c.weight;
        if (r <= 0) { picked = c; break; }
      }
      results.push({ ...picked });
    }
    // Guarantee epic showcase thrill: 10-pack box guarantees 1/1 Gold LeBron; 3+ packs guarantees at least Curry/Wemby/LeBron!
    if (qty >= 10 && !results.some((c) => c.tier === 'gold')) {
      results[results.length - 1] = { ...STAR_CARDS[0] };
    } else if (qty >= 3 && !results.some((c) => c.tier === 'gold' || c.tier === 'ssr')) {
      results[results.length - 1] = { ...(Math.random() < 0.48 ? STAR_CARDS[0] : STAR_CARDS[1]) };
    }
    // Sort so highest value climax card comes LAST for maximum excitement!
    results.sort((a, b) => a.price - b.price);
    return results;
  }

  function triggerPackOpen() {
    const p = getPack();
    const qty = state.selectedQty;
    const cost = p.prices[qty];

    if (state.coins < cost) {
      resetTearUI();
      openTopupSheet(cost);
      return;
    }

    state.isTearing = true;
    el.pack3dInner.classList.add('tearing');
    el.tearThumb.style.opacity = '0';
    el.tearPill.style.opacity = '0';
    el.tearProgressBar.style.width = '94%';
    el.packSeamGlow.style.opacity = '1';
    el.packTopStrip.classList.add('torn-away');
    el.packBodyLayer.classList.add('bursting');
    playTearBurst();

    // Update economy & box inventory
    state.coins -= cost;
    p.remain = Math.max(0, p.remain - qty);
    if (p.remain === 0) {
      p.boxNo = (p.boxNo % p.boxTotal) + 1;
      p.remain = p.total;
      p.autosLeft = 3;
    }
    syncCoins();

    // Roll cards
    const pulled = drawCards(qty);
    state.revealQueue = pulled;
    state.revealIndex = 0;
    state.revealFlipped = false;

    // Add to collection & history & live ticker
    const best = pulled[pulled.length - 1];
    pulled.forEach((c) => {
      state.collection.unshift({ ...c, obtainedAt: '刚刚', packName: p.name });
      state.pullHistory.unshift({ user: '你 (当前玩家)', card: c, time: '刚刚', packName: p.name });
    });
    state.tickerFeed.unshift({ user: '你 (欧皇时刻)', hit: best.name, time: '刚刚', img: best.img });
    syncCollectionBadge();

    // Dramatic beat before revealing overlay
    setTimeout(() => {
      openRevealOverlay(pulled);
      renderDetail();
    }, 420);
  }

  function openRevealOverlay(cards) {
    el.revealOverlay.hidden = false;
    el.revealFlash.classList.remove('boom');
    void el.revealFlash.offsetWidth;
    el.revealFlash.classList.add('boom');

    spawnParticles(true);

    if (state.turboMode) {
      showRevealSummary();
    } else {
      el.revealStage.hidden = false;
      el.revealSummary.hidden = true;
      loadRevealCard(0);
    }
  }

  function loadRevealCard(idx) {
    const card = state.revealQueue[idx];
    if (!card) {
      showRevealSummary();
      return;
    }
    state.revealIndex = idx;
    state.revealFlipped = false;

    el.revealCounter.textContent = `第 ${idx + 1} / ${state.revealQueue.length} 张`;
    el.revealCard3d.classList.remove('flipped');
    el.revealCard3d.style.transform = '';
    el.revealRays.classList.remove('ssr');

    el.revealCardImg.src = card.img;
    el.revealCardName.textContent = card.name;
    el.revealCardVal.textContent = `¥${fmtNum(card.price)}`;
    el.revealRarityTag.textContent = card.tag;
    el.revealRarityTag.className = `reveal-rarity-tag ${card.tier === 'gold' ? 'gold' : ''}`;
    el.revealCardFront.className = `reveal-card-face reveal-card-front ${card.tier === 'gold' ? 'tier-gold' : ''}`;
    el.revealHint.textContent = '点击卡片翻牌 · 揭晓球星卡';
  }

  function flipOrAdvanceReveal() {
    const card = state.revealQueue[state.revealIndex];
    if (!card) return;
    if (!state.revealFlipped) {
      state.revealFlipped = true;
      el.revealCard3d.style.transform = '';
      el.revealCard3d.classList.add('flipped');
      const isGold = card.tier === 'gold' || card.tier === 'ssr';
      if (isGold) {
        el.revealRays.classList.add('ssr');
        spawnParticles(card.tier === 'gold');
      }
      playChime(card.tier === 'gold');
      el.revealHint.textContent = state.revealIndex < state.revealQueue.length - 1
        ? '再次点击查看下一张球星卡 →'
        : '再次点击查看拆包汇总';
    } else {
      playClick(540, 0.04);
      if (state.revealIndex + 1 < state.revealQueue.length) {
        loadRevealCard(state.revealIndex + 1);
      } else {
        showRevealSummary();
      }
    }
  }

  function showRevealSummary() {
    el.revealStage.hidden = true;
    el.revealSummary.hidden = false;
    const cards = state.revealQueue;
    const totalVal = cards.reduce((s, c) => s + c.price, 0);
    const hasGold = cards.some((c) => c.tier === 'gold');

    el.summaryTitle.textContent = hasGold
      ? `🎉 爆金时刻！共拆出 ${cards.length} 张球星卡`
      : `拆包战果 · 共 ${cards.length} 张球星卡`;
    el.summaryValue.textContent = `¥${fmtNum(totalVal)}`;

    el.summaryGrid.innerHTML = cards.slice().reverse().map((c, idx) => `
      <div class="summary-card ${c.tier === 'gold' ? 'tier-gold' : ''}" data-sum-idx="${idx}">
        <img src="${c.img}" alt="${c.name}" />
        <span class="pool-mini-tag ${c.tagClass}">${c.tag}</span>
        <div class="summary-card-cap">
          <div class="summary-card-name">${c.shortName}</div>
          <div class="summary-card-price">¥${fmtNum(c.price)}</div>
        </div>
      </div>
    `).join('');

    el.summaryGrid.querySelectorAll('.summary-card').forEach((node) => {
      node.addEventListener('click', () => {
        const revCards = cards.slice().reverse();
        const card = revCards[Number(node.dataset.sumIdx)];
        if (card) openCardInspector(card);
      });
    });

    if (hasGold) {
      spawnParticles(true);
      playChime(true);
    }
  }

  // ==================== 11. PARTICLE BURST CANVAS ====================
  let particles = [];
  let fxAnimating = false;
  function spawnParticles(goldHeavy = false) {
    const count = goldHeavy ? 72 : 36;
    const colors = goldHeavy
      ? ['#FFD272', '#E8B14C', '#EA4318', '#FFFFFF']
      : ['#EA4318', '#FFD272', '#FFFFFF'];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 8.5;
      particles.push({
        x: 187.5,
        y: 360,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        size: 3 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: 0.014 + Math.random() * 0.016,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.25
      });
    }
    if (!fxAnimating) animateFx();
  }

  function animateFx() {
    fxAnimating = true;
    const ctx = el.fxCanvas.getContext('2d');
    ctx.clearRect(0, 0, 375, 814);
    particles = particles.filter((p) => p.alpha > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.vx *= 0.985;
      p.alpha -= p.decay;
      p.rot += p.vrot;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    }
    if (particles.length > 0) {
      requestAnimationFrame(animateFx);
    } else {
      fxAnimating = false;
    }
  }

  // ==================== 12. 3D HOLOGRAPHIC CARD INSPECTOR ====================
  function openCardInspector(card) {
    playClick(660, 0.04);
    el.inspectCardImg.src = card.img;
    el.inspectBadge.textContent = card.tag;
    el.inspectBadge.style.background = card.tier === 'gold'
      ? 'linear-gradient(135deg, #D99B2B, #FFE18C)'
      : 'var(--orange)';
    el.inspectBadge.style.color = card.tier === 'gold' ? '#111' : '#fff';
    el.inspectName.textContent = card.name;
    el.inspectSeries.textContent = card.series;
    el.inspectPrice.textContent = `¥${fmtNum(card.price)}`;
    el.inspectCard3d.style.transform = '';
    el.cardInspectOverlay.hidden = false;
  }

  function bind3dHoloCard(cardEl, sheenEl, requireFlipped = false) {
    cardEl.addEventListener('pointermove', (e) => {
      if (requireFlipped && !cardEl.classList.contains('flipped')) return;
      const rect = cardEl.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 26;
      const ry = (px - 0.5) * 26;
      const base = cardEl.classList.contains('flipped') ? 'rotateY(180deg) ' : '';
      cardEl.style.transform = `${base}rotateX(${rx}deg) rotateY(${ry}deg)`;
      sheenEl.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,235,170,0.55), rgba(110,220,255,0.22) 38%, transparent 70%)`;
    });
    cardEl.addEventListener('pointerleave', () => {
      cardEl.style.transform = '';
    });
  }

  // ==================== 13. DYNAMIC BOTTOM SHEETS ====================
  function openSheet(title, html) {
    playClick(540, 0.04);
    el.sheetTitle.textContent = title;
    el.sheetBody.innerHTML = html;
    el.sheetOverlay.hidden = false;
  }

  function closeSheet() {
    el.sheetOverlay.hidden = true;
  }

  function openRedeemSheet() {
    openSheet('口令兑换 · 领取能量币与卡包', `
      <p style="margin:0 0 12px;font-size:12.5px;color:var(--white-68);line-height:1.5;">输入官方活动口令即可即时到账能量币奖励，助力开拆高阶球星卡箱。</p>
      <div class="sheet-input-row">
        <input class="sheet-input" id="redeemInput" placeholder="输入暗码（如 NBA2025）" maxlength="16" />
        <button class="sheet-submit-btn" id="redeemSubmitBtn">立即兑换</button>
      </div>
      <div class="demo-code-pills">
        <button class="demo-code-pill" data-code="NBA2025">点击填入：NBA2025 (+500币)</button>
        <button class="demo-code-pill" data-code="DUNK23">点击填入：DUNK23 (+888币)</button>
      </div>
    `);
    const input = $('redeemInput');
    el.sheetBody.querySelectorAll('.demo-code-pill').forEach((b) => {
      b.addEventListener('click', () => { input.value = b.dataset.code; playClick(600, 0.03); });
    });
    $('redeemSubmitBtn').addEventListener('click', () => {
      const code = input.value.trim().toUpperCase();
      if (!code) return showToast('请输入兑换口令');
      if (state.redeemedCodes.has(code)) return showToast('该口令已兑换过啦');
      const bonusMap = { NBA2025: 500, DUNK23: 888 };
      const bonus = bonusMap[code];
      if (!bonus) return showToast('口令无效，试试 NBA2025 或 DUNK23');
      state.redeemedCodes.add(code);
      state.coins += bonus;
      syncCoins();
      playChime(true);
      closeSheet();
      showToast(`🎉 兑换成功！能量币 +${bonus}`);
    });
  }

  function openWelfareSheet() {
    openSheet('福利房 · 每日免费抽球星卡', `
      <div style="padding:16px;border-radius:14px;background:linear-gradient(135deg,rgba(234,67,24,0.22),rgba(232,177,76,0.14));border:1px solid rgba(234,67,24,0.4);text-align:center;">
        <div style="font-size:12px;color:var(--gold-bright);font-weight:700;">DAILY FREE DROP</div>
        <div style="font-size:20px;font-weight:900;margin:6px 0;">今日免费球星卡 + 100 能量币</div>
        <p style="margin:0 0 14px;font-size:12px;color:var(--white-68);">每日登录即可免费试抽 1 张全明星球星卡，直入个人收藏册！</p>
        <button class="btn-primary-orange" id="claimWelfareBtn" style="width:100%;">
          ${state.welfareClaimed ? '今日已领取（点击再送 200 演示币）' : '立即免费开抽'}
        </button>
      </div>
    `);
    $('claimWelfareBtn').addEventListener('click', () => {
      closeSheet();
      if (state.welfareClaimed) {
        state.coins += 200;
        syncCoins();
        playChime(false);
        showToast('演示体验加赠：能量币 +200 ⚡');
        return;
      }
      state.welfareClaimed = true;
      state.coins += 100;
      syncCoins();
      const freeCard = { ...STAR_CARDS[Math.floor(Math.random() * 3) + 1] };
      state.collection.unshift({ ...freeCard, obtainedAt: '福利房免费', packName: '每日福利房' });
      syncCollectionBadge();
      state.revealQueue = [freeCard];
      openRevealOverlay([freeCard]);
    });
  }

  function openTopupSheet(needed = 0) {
    openSheet('能量币快速补充（演示专用）', `
      <p style="margin:0 0 14px;font-size:12.5px;color:var(--white-68);">
        ${needed > 0 ? `当前余额不足 ¥${fmtNum(needed)}，点击下方任一档位免费补充演示能量币：` : '原型演示环境支持零成本一键加币，畅快体验端盒 10 连撕！'}
      </p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <button class="box-item" data-add="1000"><div class="box-item-num">+1,000</div><div class="box-item-meta">轻度尝鲜</div></button>
        <button class="box-item current" data-add="5000"><div class="box-item-num" style="color:var(--gold-bright)">+5,000</div><div class="box-item-meta">畅玩端盒推荐</div></button>
      </div>
    `);
    el.sheetBody.querySelectorAll('[data-add]').forEach((b) => {
      b.addEventListener('click', () => {
        const amt = Number(b.dataset.add);
        state.coins += amt;
        syncCoins();
        playChime(false);
        closeSheet();
        showToast(`⚡ 已补充 ${fmtNum(amt)} 能量币`);
      });
    });
  }

  function openSearchSheet() {
    openSheet('搜索 NBA 卡包与球星卡', `
      <input class="sheet-input" id="searchInput" style="width:100%;margin-bottom:12px;" placeholder="搜索詹姆斯、库里、文班、国宝、Mosaic..." />
      <div id="searchResults" class="odds-list"></div>
    `);
    const renderRes = (q) => {
      const kw = q.trim().toLowerCase();
      const packHits = state.packs.filter((p) => !kw || p.name.toLowerCase().includes(kw) || p.sub.toLowerCase().includes(kw));
      const cardHits = STAR_CARDS.filter((c) => !kw || c.name.toLowerCase().includes(kw) || c.series.toLowerCase().includes(kw));
      $('searchResults').innerHTML = [
        ...packHits.map((p) => `
          <button class="odds-row" data-go-pack="${p.id}" style="width:100%;text-align:left;">
            <div class="odds-left"><strong>📦 ${p.name}</strong><span>${p.sub} · 余 ${p.remain}/${p.total}</span></div>
            <span class="odds-pct">¥${p.price}</span>
          </button>
        `),
        ...cardHits.map((c) => `
          <button class="odds-row" data-inspect-card="${c.id}" style="width:100%;text-align:left;">
            <div class="odds-left"><strong>🃏 ${c.name}</strong><span>${c.series}</span></div>
            <span class="odds-pct">¥${fmtNum(c.price)}</span>
          </button>
        `)
      ].join('') || '<div style="text-align:center;color:var(--white-45);padding:24px;">未找到匹配卡包或球星卡</div>';

      $('searchResults').querySelectorAll('[data-go-pack]').forEach((b) => {
        b.addEventListener('click', () => { closeSheet(); goScreen('detail', b.dataset.goPack); });
      });
      $('searchResults').querySelectorAll('[data-inspect-card]').forEach((b) => {
        b.addEventListener('click', () => {
          closeSheet();
          const c = STAR_CARDS.find((x) => x.id === b.dataset.inspectCard);
          if (c) openCardInspector(c);
        });
      });
    };
    renderRes('');
    $('searchInput').addEventListener('input', (e) => renderRes(e.target.value));
  }

  function openNotifSheet() {
    state.unreadNotifs = false;
    el.bellDot.style.display = 'none';
    openSheet('爆金实况与系统通知', `
      <div class="odds-list">
        ${state.tickerFeed.slice(0, 5).map((t) => `
          <div class="odds-row">
            <div class="odds-left">
              <strong>${t.user} 拆出 ${t.hit}</strong>
              <span>${t.time} · The Chosen One 至尊箱</span>
            </div>
            <img src="${t.img}" style="width:28px;height:38px;border-radius:4px;object-fit:cover;" />
          </div>
        `).join('')}
      </div>
    `);
  }

  function openOddsSheet() {
    const p = getPack();
    openSheet(`${p.name} · 概率与保底公示`, `
      <div class="odds-list">
        <div class="odds-row"><div class="odds-left"><strong style="color:var(--gold-bright)">1/1 金签（亲笔签名）</strong><span>詹姆斯 / 传奇巨星 1/1 孤品</span></div><span class="odds-pct">0.12%</span></div>
        <div class="odds-row"><div class="odds-left"><strong>球衣切（落场实物切片）</strong><span>库里 / 全明星实穿球衣</span></div><span class="odds-pct">2.40%</span></div>
        <div class="odds-row"><div class="odds-left"><strong>新秀折射 RC</strong><span>文班亚马 / 热门新秀银折</span></div><span class="odds-pct">12.5%</span></div>
        <div class="odds-row"><div class="odds-left"><strong>限量编号特卡 / 银折 SP</strong><span>华子 / 东契奇高人气特卡</span></div><span class="odds-pct">84.98%</span></div>
      </div>
      <p style="margin:14px 0 0;font-size:11.5px;color:var(--white-45);line-height:1.5;">★ 端盒 10 包保底必出 1 张高价值签字特卡，箱内余量与出卡记录实时同步公开。</p>
    `);
  }

  function openRecordsSheet() {
    openSheet('本箱实时出卡记录', `
      <div class="odds-list">
        ${state.pullHistory.slice(0, 12).map((r) => `
          <div class="odds-row">
            <div class="odds-left">
              <strong>${r.card.name} <span style="color:var(--gold);font-size:11px;">(${r.card.tag})</span></strong>
              <span>${r.user} · ${r.packName} · ${r.time}</span>
            </div>
            <span class="odds-pct">¥${fmtNum(r.card.price)}</span>
          </div>
        `).join('')}
      </div>
    `);
  }

  function openBoxSwitchSheet() {
    const p = getPack();
    openSheet('选择藏品箱 · 实时余量透明', `
      <div class="box-grid-sheet">
        ${BOX_PRESETS.map((b) => `
          <button class="box-item ${b.no === p.boxNo ? 'current' : ''}" data-box-no="${b.no}" data-remain="${b.remain}" data-autos="${b.autos}">
            <div class="box-item-num">BOX ${String(b.no).padStart(3, '0')}</div>
            <div class="box-item-meta">余 ${b.remain}/${b.total} 包 · 含 ${b.autos} 签</div>
            <span class="box-item-tag">${b.no === p.boxNo ? '当前所在箱' : b.badge}</span>
          </button>
        `).join('')}
      </div>
    `);
    el.sheetBody.querySelectorAll('.box-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        p.boxNo = Number(btn.dataset.boxNo);
        p.remain = Number(btn.dataset.remain);
        p.autosLeft = Number(btn.dataset.autos);
        renderDetail();
        closeSheet();
        playClick(680, 0.05);
        showToast(`已切换至 BOX ${String(p.boxNo).padStart(3, '0')}（余 ${p.remain}/60 包）`);
      });
    });
  }

  function openFullPoolSheet() {
    openSheet('本箱可拆出球星卡一览（精选展示）', `
      <div class="collection-grid">
        ${STAR_CARDS.map((c) => `
          <button class="summary-card ${c.tier === 'gold' ? 'tier-gold' : ''}" data-pool-inspect="${c.id}">
            <img src="${c.img}" alt="${c.name}" />
            <span class="pool-mini-tag ${c.tagClass}">${c.tag}</span>
            <div class="summary-card-cap">
              <div class="summary-card-name">${c.shortName}</div>
              <div class="summary-card-price">¥${fmtNum(c.price)}</div>
            </div>
          </button>
        `).join('')}
      </div>
      <p style="margin:12px 0 0;font-size:11.5px;color:var(--white-45);text-align:center;">点击任意球星卡可开启 3D 全息折射鉴赏</p>
    `);
    el.sheetBody.querySelectorAll('[data-pool-inspect]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = STAR_CARDS.find((x) => x.id === btn.dataset.poolInspect);
        if (c) { closeSheet(); openCardInspector(c); }
      });
    });
  }

  function openCollectionSheet() {
    const totalVal = state.collection.reduce((s, c) => s + c.price, 0);
    openSheet('我的球星卡册 · 收藏柜', `
      <div class="collection-summary-bar">
        <div>
          <div style="font-size:11px;color:var(--white-68);">已收藏球星卡</div>
          <div style="font-family:var(--font-display);font-size:22px;font-weight:900;">${state.collection.length} 张</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:11px;color:var(--white-68);">卡册预估总值</div>
          <div style="font-family:var(--font-display);font-size:22px;font-weight:900;font-style:italic;color:var(--gold-bright);">¥${fmtNum(totalVal)}</div>
        </div>
      </div>
      ${state.collection.length === 0
        ? `<div style="text-align:center;padding:26px 12px;color:var(--white-45);font-size:12.5px;">
            还没有拆出球星卡哦～<br/>去卡包详情页向右滑动撕开一包试试手气！
            <div style="margin-top:14px;"><button class="btn-primary-orange" id="goUnboxFromEmpty" style="padding:0 24px;height:38px;">立即去撕包</button></div>
           </div>`
        : `<div class="collection-grid">
            ${state.collection.map((c, idx) => `
              <button class="summary-card ${c.tier === 'gold' ? 'tier-gold' : ''}" data-col-idx="${idx}">
                <img src="${c.img}" alt="${c.name}" />
                <span class="pool-mini-tag ${c.tagClass}">${c.tag}</span>
                <div class="summary-card-cap">
                  <div class="summary-card-name">${c.shortName}</div>
                  <div class="summary-card-price">¥${fmtNum(c.price)}</div>
                </div>
              </button>
            `).join('')}
           </div>`
      }
    `);
    const goBtn = $('goUnboxFromEmpty');
    if (goBtn) {
      goBtn.addEventListener('click', () => { closeSheet(); goScreen('detail', 'chosen-one'); });
    }
    el.sheetBody.querySelectorAll('[data-col-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = state.collection[Number(btn.dataset.colIdx)];
        if (c) { closeSheet(); openCardInspector(c); }
      });
    });
  }

  // ==================== 14. EVENT BINDINGS ====================
  function initEvents() {
    // Studio Sidebar Controls
    el.quickHomeBtn.addEventListener('click', () => goScreen('home'));
    el.quickDetailBtn.addEventListener('click', () => goScreen('detail'));
    el.quickCollectionBtn.addEventListener('click', () => openCollectionSheet());

    $('soundToggleBtn').addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      $('soundToggleText').textContent = `拆包音效：${state.soundEnabled ? '开启' : '静音'}`;
      $('soundToggleBtn').querySelector('.tool-dot').classList.toggle('on', state.soundEnabled);
      if (state.soundEnabled) playClick(640, 0.05);
    });

    $('refillCoinsBtn').addEventListener('click', () => {
      state.coins += 5000;
      syncCoins();
      playChime(false);
      showToast('⚡ 已补充 5,000 演示能量币');
    });

    $('resetDemoBtn').addEventListener('click', () => {
      state.coins = 2480;
      state.selectedQty = 3;
      state.activeCategory = 'all';
      state.packs = JSON.parse(JSON.stringify(INITIAL_PACKS));
      state.collection = [];
      state.redeemedCodes.clear();
      state.welfareClaimed = false;
      syncCoins();
      syncCollectionBadge();
      goScreen('home', 'chosen-one');
      showToast('↺ 原型已恢复初始状态');
    });

    // Home Top Bar
    $('homeCoinBtn').addEventListener('click', () => openTopupSheet());
    $('openSearchBtn').addEventListener('click', () => openSearchSheet());
    $('openNotifBtn').addEventListener('click', () => openNotifSheet());
    $('brandHomeReset').addEventListener('click', () => {
      $('homeScroll').scrollTo({ top: 0, behavior: 'smooth' });
      playClick(500, 0.03);
    });

    // Hero Banner & Dots
    el.heroCard.addEventListener('click', (e) => {
      if (e.target.closest('.hero-dot')) return;
      const slidePack = state.packs[state.heroSlide % 3];
      goScreen('detail', slidePack.id);
    });
    el.heroDots.querySelectorAll('.hero-dot').forEach((dot) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        state.heroSlide = Number(dot.dataset.slide);
        renderHero();
        playClick(520, 0.03);
      });
    });

    // Feature Matrix
    $('arcadeEntryBtn').addEventListener('click', () => {
      state.selectedQty = 3;
      goScreen('detail', 'chosen-one');
      showToast('街机拆卡机就绪 · 滑开封口即刻出卡！');
    });
    $('redeemEntryBtn').addEventListener('click', () => openRedeemSheet());
    $('welfareEntryBtn').addEventListener('click', () => openWelfareSheet());
    $('liveTicker').addEventListener('click', () => openNotifSheet());

    // Category Filters
    el.filterPills.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.activeCategory = pill.dataset.cat;
        el.filterPills.querySelectorAll('.filter-pill').forEach((x) => x.classList.toggle('active', x === pill));
        renderPackGrid();
        playClick(560, 0.035);
      });
    });

    // Floating Capsule Bottom Nav
    $('floatingNav').querySelectorAll('.nav-item').forEach((item) => {
      item.addEventListener('click', () => {
        const tab = item.dataset.tab;
        playClick(520, 0.04);
        if (tab === 'home') {
          $('floatingNav').querySelectorAll('.nav-item').forEach((x) => x.classList.toggle('active', x === item));
          $('homeScroll').scrollTo({ top: 0, behavior: 'smooth' });
        } else if (tab === 'zone') {
          $('floatingNav').querySelectorAll('.nav-item').forEach((x) => x.classList.toggle('active', x === item));
          $('packSectionHeader').scrollIntoView({ behavior: 'smooth', block: 'start' });
          showToast('已定位至 NBA 球星卡专区');
        } else if (tab === 'activity') {
          openWelfareSheet();
        } else if (tab === 'me') {
          openCollectionSheet();
        }
      });
    });

    // Detail Top & Utility Controls
    $('detailBackBtn').addEventListener('click', () => goScreen('home'));
    $('detailShareBtn').addEventListener('click', () => {
      playClick(620, 0.04);
      showToast('🔗 已复制当前臻藏箱分享链接');
    });
    $('openFullPoolBtn').addEventListener('click', () => openFullPoolSheet());
    $('openOddsBtn').addEventListener('click', () => openOddsSheet());
    $('openRecordsBtn').addEventListener('click', () => openRecordsSheet());
    $('openBoxSwitchBtn').addEventListener('click', () => openBoxSwitchSheet());

    el.toggleTurboBtn.addEventListener('click', () => {
      state.turboMode = !state.turboMode;
      el.toggleTurboBtn.classList.toggle('active', state.turboMode);
      el.turboLabel.textContent = state.turboMode ? '极速' : '进阶';
      playClick(state.turboMode ? 720 : 480, 0.05);
      showToast(state.turboMode ? '⚡ 已开启极速连开（撕包直接展示全卡汇总）' : '已切换为标准逐张翻牌体验');
    });

    // Quantity Selector Keys
    el.qtyGrid.querySelectorAll('.qty-key').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedQty = Number(btn.dataset.qty);
        el.qtyGrid.querySelectorAll('.qty-key').forEach((x) => x.classList.toggle('active', x === btn));
        updateTearLabel();
        el.tearPill.classList.remove('pulse');
        void el.tearPill.offsetWidth;
        el.tearPill.classList.add('pulse');
        playClick(580 + state.selectedQty * 15, 0.04);
      });
    });

    // Unboxing Reveal Overlay Events
    el.revealCard3d.addEventListener('click', () => flipOrAdvanceReveal());
    el.revealSkipBtn.addEventListener('click', () => {
      playClick(600, 0.04);
      showRevealSummary();
    });
    $('summarySaveBtn').addEventListener('click', () => {
      el.revealOverlay.hidden = true;
      resetTearUI();
      openCollectionSheet();
    });
    $('summaryAgainBtn').addEventListener('click', () => {
      el.revealOverlay.hidden = true;
      resetTearUI();
      el.tearPill.classList.remove('pulse');
      void el.tearPill.offsetWidth;
      el.tearPill.classList.add('pulse');
      showToast('新卡包已就位 · 再次向右滑撕开包！');
    });

    // Card Inspector & Sheet Close
    $('closeInspectBtn').addEventListener('click', () => { el.cardInspectOverlay.hidden = true; });
    el.cardInspectOverlay.addEventListener('click', (e) => {
      if (e.target === el.cardInspectOverlay) el.cardInspectOverlay.hidden = true;
    });
    $('sheetCloseBtn').addEventListener('click', () => closeSheet());
    el.sheetOverlay.addEventListener('click', (e) => {
      if (e.target === el.sheetOverlay) closeSheet();
    });

    // 3D Holo listeners
    bindPackInteractions();
    bind3dHoloCard(el.inspectCard3d, el.inspectHoloSheen, false);
    bind3dHoloCard(el.revealCard3d, el.revealHoloSheen, true);
  }

  function fitPhoneToViewport() {
    const stage = document.querySelector('.phone-stage');
    if (!stage) return;
    if (window.innerWidth <= 860) {
      stage.style.transform = '';
      return;
    }
    const maxH = window.innerHeight - 28;
    const scale = Math.min(1, maxH / 836);
    stage.style.transform = scale < 0.995 ? `scale(${scale.toFixed(4)})` : '';
  }

  // ==================== 15. BOOTSTRAP ====================
  function init() {
    fitPhoneToViewport();
    window.addEventListener('resize', fitPhoneToViewport);
    syncCoins();
    renderHero();
    renderPackGrid();
    renderDetail();
    initEvents();

    // Auto-cycle live ticker & hero banner subtly on Home
    setInterval(() => {
      if (state.screen === 'home' && el.sheetOverlay.hidden && el.revealOverlay.hidden) {
        rotateTicker();
      }
    }, 3600);

    setInterval(() => {
      if (state.screen === 'home' && el.sheetOverlay.hidden && el.revealOverlay.hidden) {
        state.heroSlide = (state.heroSlide + 1) % 3;
        renderHero();
      }
    }, 5200);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
