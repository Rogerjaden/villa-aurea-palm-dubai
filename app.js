(() => {
  // ---------- plane dimensions ----------
  // Estate exterior photo (ext_rear_twilight.jpg): 2560 x 1708
  // Isometric cutaway dollhouses (dh_*.jpg): 1344 x 756 (16:9)
  // Real room interior photos (assets/photos/*.jpg): 2560 x 1708
  const EW = 2560, EH = 1708;
  const DW = 1344, DH = 756;
  const RW = 2560, RH = 1708;

  // ---------- 4 architectural wings / levels of Villa Aurea (Palm Leaves, Dubai) ----------
  const LEVELS = [
    {
      id: 'sky',
      num: '04',
      levelLabel: 'Level 4',
      eyebrow: 'Level 4 · Primary Wing & Rooftop',
      name: 'Primary Sky Suite',
      pinLabel: 'Sky Suite & Roof',
      badge: 'Retractable Stargazing Roof',
      tagSpec: 'Retractable Stargazing Roof · 4 Spaces',
      copy: 'Crowns Villa Aurea with a motorized retractable glass roof over the primary bed for desert stargazing, sculptural marble spa bath, curved couture dressing galleries, and a glowing rooftop fire lounge overlooking the Palm leaves and Arabian Gulf.',
      specs: [
        ['1', 'Retractable Roof'],
        ['2', 'Couture Closets'],
        ['360°', 'Palm & Gulf Views'],
      ],
      img: 'assets/dh_sky.jpg',
      // Polygon traced directly onto ext_rear_twilight.jpg (2560 x 1708)
      poly: '620,975 760,880 1045,795 1090,730 1320,722 1465,775 1785,845 2165,800 2470,745 2470,1015 1910,1042 1390,1022 650,1035',
      pin: { x: 1320, y: 845 },
      crop: { x: 640, y: 510, w: 1480, h: 987 },
      rooms: [
        {
          id: 'primary',
          name: 'Primary Sky Suite',
          x: 51.5,
          y: 41.0,
          img: 'assets/photos/room_primary_suite.jpg',
          altImg: 'assets/photos/room_primary_night.jpg',
          altLabel: 'Twilight View',
          caption: 'Primary suite beneath a motorized retractable glass roof that opens for stargazing above the Palm leaves of Dubai.',
        },
        {
          id: 'bath',
          name: 'Sculptural Marble Bath',
          x: 24.5,
          y: 52.0,
          img: 'assets/photos/room_primary_bath.jpg',
          caption: 'Floor-to-ceiling veined marble primary bathroom with freestanding sculptural soaking tub and garden views.',
        },
        {
          id: 'closet',
          name: 'Couture Dressing Gallery',
          x: 73.5,
          y: 48.0,
          img: 'assets/photos/room_closet.jpg',
          caption: 'Curved boutique walk-in dressing gallery with backlit glass vitrines and illuminated marble jewelry island.',
        },
        {
          id: 'rooftop',
          name: 'Rooftop Fire Lounge',
          x: 60.0,
          y: 69.5,
          img: 'assets/photos/ext_fire_lounge.jpg',
          altImg: 'assets/photos/ext_panorama.jpg',
          altLabel: 'Gulf Panorama',
          caption: 'Elevated terrace fire lounge with curved built-in seating and panoramic views across the Palm leaves toward the Dubai skyline and Arabian Gulf.',
        },
      ],
    },
    {
      id: 'main',
      num: '03',
      levelLabel: 'Level 3',
      eyebrow: 'Level 3 · Main Pavilion & Grounds',
      name: 'The Main Pavilion',
      pinLabel: 'Main Pavilion',
      badge: '30-Foot Glass Pivot Doors',
      tagSpec: '30-Ft Pivot Doors · Floating Staircase · 5 Spaces',
      copy: 'Clad entirely in natural teak and travertine stone, the main living pavilion opens effortlessly to the private waterfront Palm grounds through 30-foot pivot doors, anchored by the four-story suspended bronze staircase and infinity lap pool.',
      specs: [
        ['30 FT', 'Pivot Doors'],
        ['4-Story', 'Floating Stair'],
        ['53,220', 'Sq Ft Plot'],
      ],
      img: 'assets/dh_main.jpg',
      poly: '765,1032 1390,1022 1875,1040 1875,1338 765,1338',
      pin: { x: 1320, y: 1185 },
      crop: { x: 640, y: 690, w: 1440, h: 960 },
      rooms: [
        {
          id: 'living',
          name: 'Grand Living Pavilion',
          x: 44.5,
          y: 52.0,
          img: 'assets/photos/room_living.jpg',
          caption: 'Open-plan living pavilion framed by natural stone, teak soffits, and floor-to-ceiling glass walls.',
        },
        {
          id: 'staircase',
          name: '4-Story Floating Staircase',
          x: 54.5,
          y: 33.5,
          img: 'assets/photos/room_staircase.jpg',
          caption: 'Four-story bronze-finished spiral staircase suspended from the ceiling above a serene reflecting pool.',
        },
        {
          id: 'kitchen',
          name: 'Veined-Stone Show Kitchen',
          x: 76.5,
          y: 49.5,
          img: 'assets/photos/room_show_kitchen.jpg',
          altImg: 'assets/photos/room_chef_kitchen.jpg',
          altLabel: 'Chef’s Kitchen',
          caption: 'Sculptural veined-stone waterfall island and walnut millwork paired with a full stainless commercial catering kitchen.',
        },
        {
          id: 'dining',
          name: 'Formal Dining & Pivot Doors',
          x: 62.0,
          y: 64.0,
          img: 'assets/photos/room_dining.jpg',
          altImg: 'assets/photos/ext_alfresco.jpg',
          altLabel: 'Al Fresco Patio',
          caption: '12-seat formal dining hall opening through monumental 30-foot pivot doors to poolside al fresco dining.',
        },
        {
          id: 'pool',
          name: 'Infinity Pool & Loggia',
          x: 27.5,
          y: 67.5,
          img: 'assets/photos/ext_infinity_pool.jpg',
          altImg: 'assets/photos/ext_courtyard.jpg',
          altLabel: 'Twilight Courtyard',
          caption: 'Heated infinity lap pool, circular sunken water lounge, and timber-columned reflecting loggia.',
        },
      ],
    },
    {
      id: 'spa',
      num: '02',
      levelLabel: 'Level 2',
      eyebrow: 'Level 2 · Wellness, Cinema & Wine',
      name: 'Forest Spa & Cinema',
      pinLabel: 'Forest Spa & Cinema',
      badge: 'Water Journey & Red-Light Therapy',
      tagSpec: 'Forest Spa · Screening Room · Antique Wine Room',
      copy: 'Inspired by nature with elements of fire and water—featuring a forest-canopy indoor spa with hot and cold plunge pools, red-light hydrotherapy chamber, private screening room, gym, and wine room behind 200-year-old antique doors.',
      specs: [
        ['Forest', 'Water Journey'],
        ['200 YR', 'Antique Doors'],
        ['Red-Light', 'Hydrotherapy'],
      ],
      img: 'assets/dh_spa.jpg',
      poly: '22,986 765,1032 765,1340 22,1358',
      pin: { x: 475, y: 1175 },
      crop: { x: 0, y: 690, w: 1360, h: 907 },
      rooms: [
        {
          id: 'forest-spa',
          name: 'Forest Indoor Spa',
          x: 27.5,
          y: 47.0,
          img: 'assets/photos/room_spa.jpg',
          caption: 'Lush ceiling greenery, tropical-scene LED wall, stone stepping pads, hot & cold plunge pools, and red-light hydrotherapy.',
        },
        {
          id: 'screening',
          name: 'Private Screening Room',
          x: 75.5,
          y: 46.5,
          img: 'assets/photos/room_screening.jpg',
          altImg: 'assets/photos/ext_lawn_cinema.jpg',
          altLabel: 'Lawn Cinema',
          caption: 'Acoustic wood-coffered private cinema with tiered cream lounge seating, complemented by an outdoor garden lawn cinema.',
        },
        {
          id: 'wine',
          name: 'Antique-Door Wine Cellar',
          x: 52.5,
          y: 71.0,
          img: 'assets/photos/room_wine.jpg',
          caption: 'Climate-controlled wine cellar and tasting room entered through 200-year-old antique carved wood doors.',
        },
        {
          id: 'gym',
          name: 'Private Fitness Studio',
          x: 48.0,
          y: 28.0,
          img: 'assets/photos/room_gym.jpg',
          caption: 'Fully outfitted private training studio with cardio suite, free weights, and heavy punching bag.',
        },
      ],
    },
    {
      id: 'auto',
      num: '01',
      levelLabel: 'Level 1',
      eyebrow: 'Level 1 · Collector’s Wing & Study',
      name: 'Auto Gallery & Jazz Club',
      pinLabel: 'Auto Gallery & Jazz',
      badge: '6-Car Museum & Live Stage',
      tagSpec: '6-Car Auto Gallery · Jazz Club · Bronze Bar · Study',
      copy: 'A nocturnal collector’s sanctuary pairing a six-car glass auto gallery with an intimate Jazz Club complete with grand piano, backlit fluted bronze bar, and a double-height executive study below the floating staircase.',
      specs: [
        ['6 Cars', 'Auto Gallery'],
        ['Jazz', 'Piano Lounge'],
        ['2-Story', 'Bronze Study'],
      ],
      img: 'assets/dh_auto.jpg',
      poly: '1875,1040 2538,1012 2538,1342 1875,1338',
      pin: { x: 2015, y: 1185 },
      crop: { x: 1180, y: 690, w: 1380, h: 920 },
      rooms: [
        {
          id: 'gallery',
          name: '6-Car Auto Gallery',
          x: 29.0,
          y: 49.5,
          img: 'assets/photos/room_auto_gallery.jpg',
          altImg: 'assets/photos/ext_arrival.jpg',
          altLabel: 'Arrival Court',
          caption: 'Museum-grade subterranean auto gallery showcasing six collector vehicles directly beside the Jazz Club.',
        },
        {
          id: 'jazz',
          name: 'Jazz Club & Grand Piano',
          x: 49.5,
          y: 65.0,
          img: 'assets/photos/room_jazz_club.jpg',
          caption: 'Intimate live-music Jazz Club anchored by a grand piano, sculptural wood tables, and theatrical mood lighting.',
        },
        {
          id: 'bar',
          name: 'Fluted Bronze Bar Lounge',
          x: 73.5,
          y: 45.5,
          img: 'assets/photos/room_bar_lounge.jpg',
          caption: 'Illuminated backlit stone bar and fluted bronze cocktail salon with deep-red curved banquettes.',
        },
        {
          id: 'study',
          name: 'Double-Height Study',
          x: 49.5,
          y: 27.5,
          img: 'assets/photos/room_office.jpg',
          caption: 'Executive double-height study tucked beneath the suspended four-story bronze staircase and sculptural chandelier.',
        },
      ],
    },
  ];

  const CLIPS = window.ESTATE_CLIPS || {};

  // ---------- dom ----------
  const $ = (s) => document.querySelector(s);
  const app = $('#app');
  const estateLayer = $('#estateLayer'), estatePlane = $('#estatePlane'), zonesSvg = $('#zones'), zonePinsEl = $('#zonePins');
  const unitLayer = $('#unitLayer'), unitPlane = $('#unitPlane'), unitImg = $('#unitImg'), dotsEl = $('#dots');
  const roomLayer = $('#roomLayer'), roomPlane = $('#roomPlane'), roomImg = $('#roomImg');
  const clip = $('#clip'), flash = $('#flash');
  const tag = $('#levelTag'), cursor = $('#cursor');
  const panel = $('#unitPanel'), roomBar = $('#roomBar');
  const rcText = $('#rcText'), rbAlt = $('#rbAlt');
  const modal = $('#inquireModal'), inquireForm = $('#inquireForm');

  const state = { view: 'estate', hover: null, level: null, room: null, altActive: false, busy: false };
  const isPortrait = () => innerWidth / innerHeight < 1;
  const coarse = matchMedia('(pointer: coarse)').matches;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- geometry ----------
  function frameRect(w = DW, h = DH) {
    const vw = innerWidth, vh = innerHeight;
    if (isPortrait()) {
      const fw = vw * 1.04, fh = fw * h / w;
      return { x: (vw - fw) / 2, y: Math.max(64, vh * 0.36 - fh / 2), w: fw, h: fh };
    }
    const s = Math.max(vw / w, vh / h);
    return { x: (vw - w * s) / 2, y: (vh - h * s) / 2, w: w * s, h: h * s };
  }

  function estateRest() {
    const vw = innerWidth, vh = innerHeight;
    const s = Math.max(vw / EW, vh / EH);
    return { s, tx: (vw - EW * s) / 2, ty: (vh - EH * s) / 2 };
  }

  function fitRect(r, fr) {
    const s = fr.w / r.w;
    return { s, tx: fr.x - r.x * s, ty: fr.y - r.y * s };
  }

  const setT = (el, t, ms = 0, ease = 'var(--ease)') => {
    el.style.transition = ms ? `transform ${ms}ms ${ease}` : 'none';
    el.style.transform = `translate3d(${t.tx}px, ${t.ty}px, 0) scale(${t.s})`;
  };

  function sizePlanes() {
    estatePlane.style.width = EW + 'px'; estatePlane.style.height = EH + 'px';
    unitPlane.style.width = DW + 'px'; unitPlane.style.height = DH + 'px';
    roomPlane.style.width = RW + 'px'; roomPlane.style.height = RH + 'px';
  }

  function roomFit() {
    const vw = innerWidth, vh = innerHeight;
    const s = Math.max(vw / RW, vh / RH);
    return { s, tx: (vw - RW * s) / 2, ty: (vh - RH * s) / 2 };
  }

  // ---------- exterior SVG zones & beacon pins ----------
  const NS = 'http://www.w3.org/2000/svg';
  for (const lvl of LEVELS) {
    const p = document.createElementNS(NS, 'polygon');
    p.setAttribute('points', lvl.poly);
    p.setAttribute('class', 'zone');
    p.dataset.id = lvl.id;
    lvl.el = p;
    zonesSvg.appendChild(p);

    const pin = document.createElement('div');
    pin.className = 'zpin';
    pin.dataset.id = lvl.id;
    pin.style.left = lvl.pin.x + 'px';
    pin.style.top = lvl.pin.y + 'px';
    pin.innerHTML = `<span class="zpin-dot"></span><span class="zpin-label">${lvl.num} · ${lvl.pinLabel}</span>`;
    pin.addEventListener('pointerenter', (e) => {
      if (state.view !== 'estate' || state.busy || e.pointerType === 'touch') return;
      cancelHoverClear();
      setHover(lvl);
    });
    pin.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'touch' && state.view === 'estate') scheduleHoverClear();
    });
    pin.addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.view !== 'estate' || state.busy) return;
      if (coarse && state.hover !== lvl) { setHover(lvl); return; }
      enterLevel(lvl);
    });
    lvl.pinEl = pin;
    zonePinsEl.appendChild(pin);
  }

  let currentEstate = estateRest();

  function syncPinsTo(t) {
    const inv = 1 / t.s;
    for (const lvl of LEVELS) {
      lvl.pinEl.style.transform = `translate(-50%, -50%) scale(${inv})`;
    }
  }

  function showTag(lvl) {
    $('#ftLevel').textContent = lvl.levelLabel;
    $('#ftNum').textContent = lvl.num;
    $('#ftType').textContent = lvl.name;
    $('#ftSpec').textContent = lvl.tagSpec;
    $('#ftStatus').textContent = lvl.badge;
    $('#ftEnter').textContent = `Enter ${lvl.levelLabel.toLowerCase()} →`;
    if (!isPortrait()) {
      const t = currentEstate;
      const sx = lvl.pin.x * t.s + t.tx;
      const sy = lvl.pin.y * t.s + t.ty;
      const preferLeft = sx > innerWidth * 0.58;
      const x = preferLeft ? Math.max(24, sx - 320) : Math.min(innerWidth - 324, sx + 22);
      const y = Math.max(120, Math.min(innerHeight - 130, sy));
      tag.style.left = x + 'px';
      tag.style.top = y + 'px';
    }
    tag.classList.add('on');
  }

  function setHover(lvl) {
    if (state.hover === lvl) return;
    if (state.hover) {
      state.hover.el.classList.remove('on');
      state.hover.pinEl.classList.remove('on');
    }
    state.hover = lvl;
    if (lvl) {
      lvl.el.classList.add('on');
      lvl.pinEl.classList.add('on');
      showTag(lvl);
      cursor.classList.add('big');
    } else {
      tag.classList.remove('on');
      cursor.classList.remove('big');
    }
  }

  let hoverClearTimer = null;
  const cancelHoverClear = () => { if (hoverClearTimer) { clearTimeout(hoverClearTimer); hoverClearTimer = null; } };
  const scheduleHoverClear = () => {
    cancelHoverClear();
    hoverClearTimer = setTimeout(() => {
      if (state.view === 'estate' && !tag.matches(':hover')) setHover(null);
    }, 150);
  };

  zonesSvg.addEventListener('pointermove', (e) => {
    if (state.view !== 'estate' || state.busy || e.pointerType === 'touch') return;
    cancelHoverClear();
    const id = e.target.dataset?.id;
    setHover(id ? LEVELS.find((l) => l.id === id) : null);
  });
  zonesSvg.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'touch' && state.view === 'estate') scheduleHoverClear();
  });
  tag.addEventListener('pointerenter', cancelHoverClear);
  tag.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'touch' && state.view === 'estate') scheduleHoverClear();
  });
  zonesSvg.addEventListener('click', (e) => {
    if (state.view !== 'estate' || state.busy) return;
    const id = e.target.dataset?.id;
    const lvl = LEVELS.find((l) => l.id === id);
    if (!lvl) { setHover(null); return; }
    if (coarse && state.hover !== lvl) { setHover(lvl); return; }
    enterLevel(lvl);
  });
  $('#ftEnter').addEventListener('click', () => state.hover && enterLevel(state.hover));

  // ---------- media helpers ----------
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const show = (el) => el.classList.remove('hidden');
  const hide = (el) => el.classList.add('hidden');
  const loaded = (img, src) => new Promise((res) => {
    if (img.getAttribute('src') === src && img.complete) return res();
    img.onload = () => res(); img.onerror = () => res(); img.src = src;
  });
  const preload = (src) => { if (src) { const i = new Image(); i.src = src; } };

  // ---------- dollhouse layout & hotspots ----------
  const FULL_DH = { x: 0, y: 0, w: DW, h: DH };

  function unitRest() {
    if (isPortrait()) return fitRect(FULL_DH, frameRect(DW, DH));
    const vw = innerWidth, vh = innerHeight, panelW = 420;
    const aw = vw - panelW - 24, ah = vh - 96;
    const s = Math.min(aw / (DW * 0.90), ah / (DH * 0.86));
    return { s, tx: 16 + aw / 2 - (DW / 2) * s, ty: 54 + ah / 2 - (DH / 2) * s };
  }
  function layoutUnit() { setT(unitPlane, unitRest()); }
  const unitAtFrame = () => setT(unitPlane, fitRect(FULL_DH, frameRect(DW, DH)));

  let dotTimers = [];
  const clearDotTimers = () => { dotTimers.forEach(clearTimeout); dotTimers = []; };
  let currentDotInv = 1;
  const applyDotTransform = (d, active) => {
    const s = active ? currentDotInv : currentDotInv * 0.92;
    d.style.transform = `translate(-50%, -50%) scale(${s})`;
  };
  function syncDotsTo(t) {
    currentDotInv = 1 / t.s;
    for (const d of dotsEl.children) applyDotTransform(d, d.classList.contains('on'));
  }
  function syncDotScale() {
    syncDotsTo(state.view === 'zoom' ? fitRect(FULL_DH, frameRect(DW, DH)) : unitRest());
  }

  // ---------- transitions ----------
  async function enterLevel(lvl) {
    if (state.busy) return;
    state.busy = true;
    state.level = lvl;
    setHover(null);
    app.dataset.view = 'zoom';

    const imgReady = loaded(unitImg, lvl.img);
    lvl.rooms.forEach((r) => { preload(r.img); preload(r.altImg); });

    const t = fitRect(lvl.crop, frameRect(EW, EH));
    lvl.el.classList.add('on');
    setT(estatePlane, t, reduce ? 0 : 950);
    currentEstate = t;
    await wait(reduce ? 0 : 900);
    lvl.el.classList.remove('on');
    await imgReady;

    unitAtFrame();
    buildUnitUI(lvl);

    const fr = frameRect(DW, DH), base = fitRect(FULL_DH, fr);
    const from = { s: base.s * 1.15, tx: base.tx - (DW * base.s * 0.075), ty: base.ty - (DH * base.s * 0.075) };
    setT(unitPlane, from);
    unitLayer.style.transition = 'none';
    unitLayer.style.opacity = 0;
    show(unitLayer);
    unitLayer.getBoundingClientRect();
    unitLayer.style.transition = 'opacity .65s ease';
    unitLayer.style.opacity = 1;
    setT(unitPlane, base, reduce ? 0 : 1150, 'var(--ease-out)');
    await wait(reduce ? 0 : 750);
    hide(estateLayer);

    const rest = unitRest();
    setT(unitPlane, rest, reduce ? 0 : 850, 'var(--ease)');
    syncDotsTo(rest);
    app.dataset.view = 'unit';
    state.view = 'unit';
    panel.classList.add('on');
    panel.setAttribute('aria-hidden', 'false');

    clearDotTimers();
    [...dotsEl.children].forEach((d, i) => {
      dotTimers.push(setTimeout(() => {
        if (state.view !== 'unit') return;
        d.classList.add('on');
        applyDotTransform(d, true);
      }, 60 * i));
    });
    state.busy = false;
  }

  function buildUnitUI(lvl) {
    $('#pEyebrow').textContent = lvl.eyebrow;
    $('#pTitle').textContent = lvl.name;
    $('#pPrice').textContent = `AED 495,000,000 · ${lvl.badge}`;
    $('#pSpecs').innerHTML = lvl.specs.map(([val, lbl]) => `<div><strong>${val}</strong><span>${lbl}</span></div>`).join('');
    $('#pCopy').textContent = lvl.copy;
    const list = $('#pRooms');
    list.innerHTML = '';
    dotsEl.innerHTML = '';

    lvl.rooms.forEach((r) => {
      const d = document.createElement('div');
      d.className = 'dot';
      d.style.left = (r.x / 100) * DW + 'px';
      d.style.top = (r.y / 100) * DH + 'px';
      d.innerHTML = `<button type="button" aria-label="Enter ${r.name}"><i></i></button><span class="dl">${r.name}</span>`;
      d.querySelector('button').addEventListener('click', () => enterRoom(r));
      dotsEl.appendChild(d);

      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = r.name;
      b.addEventListener('click', () => enterRoom(r));
      b.addEventListener('pointerenter', () => d.classList.add('hot'));
      b.addEventListener('pointerleave', () => d.classList.remove('hot'));
      list.appendChild(b);
    });
    requestAnimationFrame(syncDotScale);
  }

  async function enterRoom(r, fromRoom = false) {
    if (state.busy) return;
    state.busy = true;
    const lvl = state.level;
    state.room = r;
    state.altActive = false;

    const imgReady = loaded(roomImg, r.img);
    panel.classList.remove('on');
    panel.setAttribute('aria-hidden', 'true');
    roomBar.classList.remove('on');
    clearDotTimers();
    [...dotsEl.children].forEach((d) => {
      d.classList.remove('on');
      applyDotTransform(d, false);
    });
    syncDotScale();

    if (fromRoom) {
      flash.classList.add('on');
      await wait(280);
      await imgReady;
      setT(roomPlane, roomFit());
      flash.classList.remove('on');
    } else {
      await imgReady;
      const base = unitRest();
      const k = 2.6, px = (r.x / 100) * DW, py = (r.y / 100) * DH;
      const z = { s: base.s * k, tx: innerWidth / 2 - px * base.s * k, ty: innerHeight / 2 - py * base.s * k };
      setT(unitPlane, z, reduce ? 0 : 950);
      const rf = roomFit();
      setT(roomPlane, { s: rf.s * 1.10, tx: rf.tx - RW * rf.s * 0.05, ty: rf.ty - RH * rf.s * 0.05 });
      await wait(reduce ? 0 : 500);
      roomLayer.style.transition = 'opacity .55s ease';
      roomLayer.style.opacity = 0;
      show(roomLayer);
      roomLayer.getBoundingClientRect();
      roomLayer.style.opacity = 1;
      setT(roomPlane, rf, reduce ? 0 : 1250, 'var(--ease-out)');
      await wait(reduce ? 0 : 600);
      hide(unitLayer);
      layoutUnit();
    }

    updateRoomChrome(lvl, r);
    roomBar.classList.add('on');
    roomBar.setAttribute('aria-hidden', 'false');
    app.dataset.view = 'room';
    state.view = 'room';
    state.busy = false;
  }

  function updateRoomChrome(lvl, r) {
    $('#rbFloor').textContent = `${lvl.levelLabel} · ${lvl.name}`;
    $('#rbRoom').textContent = r.name;
    rcText.textContent = r.caption;
    if (r.altImg) {
      rbAlt.classList.remove('hidden');
      rbAlt.textContent = state.altActive ? 'Primary View' : (r.altLabel || 'Alternate View');
    } else {
      rbAlt.classList.add('hidden');
    }

    const chips = $('#rbChips');
    chips.innerHTML = '';
    lvl.rooms.forEach((x) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = x.name;
      if (x === r) b.setAttribute('aria-current', 'true');
      b.addEventListener('click', () => x !== state.room && enterRoom(x, true));
      chips.appendChild(b);
    });
  }

  rbAlt.addEventListener('click', async () => {
    if (state.busy || !state.room?.altImg) return;
    state.busy = true;
    state.altActive = !state.altActive;
    const targetSrc = state.altActive ? state.room.altImg : state.room.img;
    flash.classList.add('on');
    await wait(240);
    await loaded(roomImg, targetSrc);
    setT(roomPlane, roomFit());
    updateRoomChrome(state.level, state.room);
    flash.classList.remove('on');
    state.busy = false;
  });

  async function back() {
    if (!modal.classList.contains('hidden')) {
      closeModal();
      return;
    }
    if (state.busy) return;
    state.busy = true;

    if (state.view === 'room') {
      roomBar.classList.remove('on');
      roomBar.setAttribute('aria-hidden', 'true');
      layoutUnit();
      syncDotsTo(unitRest());
      unitLayer.style.transition = 'none';
      unitLayer.style.opacity = 1;
      show(unitLayer);
      roomLayer.style.transition = 'opacity .55s ease';
      roomLayer.style.opacity = 0;
      await wait(550);
      hide(roomLayer);

      app.dataset.view = 'unit';
      state.view = 'unit';
      panel.classList.add('on');
      panel.setAttribute('aria-hidden', 'false');
      clearDotTimers();
      [...dotsEl.children].forEach((d, i) => {
        dotTimers.push(setTimeout(() => {
          if (state.view !== 'unit') return;
          d.classList.add('on');
          applyDotTransform(d, true);
        }, 50 * i));
      });
    } else if (state.view === 'unit') {
      const lvl = state.level;
      panel.classList.remove('on');
      panel.setAttribute('aria-hidden', 'true');
      clearDotTimers();
      [...dotsEl.children].forEach((d) => {
        d.classList.remove('on');
        applyDotTransform(d, false);
      });

      currentEstate = fitRect(lvl.crop, frameRect(EW, EH));
      setT(estatePlane, currentEstate);
      show(estateLayer);
      unitLayer.style.transition = 'opacity .55s ease';
      unitLayer.style.opacity = 0;
      await wait(550);
      hide(unitLayer);

      currentEstate = estateRest();
      setT(estatePlane, currentEstate, reduce ? 0 : 1050);
      syncPinsTo(currentEstate);
      await wait(reduce ? 0 : 1050);
      app.dataset.view = 'estate';
      state.view = 'estate';
    }
    state.busy = false;
  }

  async function goHome() {
    if (state.view === 'room') {
      await back();
      await back();
    } else if (state.view === 'unit') {
      await back();
    }
  }

  // ---------- modal & actions ----------
  function openModal() {
    modal.classList.remove('hidden');
  }
  function closeModal() {
    modal.classList.add('hidden');
  }

  inquireForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(inquireForm);
    const guest = (fd.get('name') || 'Guest').toString().trim();
    closeModal();
    inquireForm.reset();
    toast(`Private showing request received for ${guest} — Aurelia Private Estates Dubai will follow up shortly.`);
  });

  document.addEventListener('click', (e) => {
    const j = e.target.closest('[data-jump]');
    if (j && state.view === 'estate' && !state.busy) {
      e.preventDefault();
      const lvl = LEVELS.find((x) => x.id === j.dataset.jump);
      if (lvl) enterLevel(lvl);
      return;
    }
    const a = e.target.closest('[data-action]');
    if (!a) return;
    e.preventDefault();
    const act = a.dataset.action;
    if (act === 'back') back();
    if (act === 'home') goHome();
    if (act === 'inquire') openModal();
    if (act === 'close-modal') closeModal();
  });

  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') back();
  });

  let activeToast = null;
  let toastTimer = null;
  function toast(msg) {
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    if (!activeToast) {
      activeToast = document.createElement('div');
      activeToast.className = 'toast';
      activeToast.setAttribute('role', 'status');
      app.appendChild(activeToast);
    }
    activeToast.textContent = msg;
    activeToast.getBoundingClientRect();
    activeToast.classList.add('on');
    toastTimer = setTimeout(() => {
      if (!activeToast) return;
      const el = activeToast;
      el.classList.remove('on');
      toastTimer = setTimeout(() => {
        if (el === activeToast) activeToast = null;
        el.remove();
      }, 240);
    }, 3400);
  }

  // ---------- cursor ----------
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    const hot = e.target.closest('.dot button, button, a, .zone, .zpin, .brand');
    cursor.classList.toggle('big', !!hot);
  });

  // ---------- layout + intro ----------
  function relayout() {
    sizePlanes();
    if (state.view === 'estate') {
      currentEstate = estateRest();
      setT(estatePlane, currentEstate);
      syncPinsTo(currentEstate);
    } else if (state.level) {
      currentEstate = fitRect(state.level.crop, frameRect(EW, EH));
      setT(estatePlane, currentEstate);
    }
    layoutUnit();
    syncDotScale();
    if (state.view === 'room') setT(roomPlane, roomFit());
    if (state.hover) showTag(state.hover);
  }
  addEventListener('resize', relayout);
  relayout();

  async function intro() {
    if (reduce) return;
    const t = estateRest();
    setT(estatePlane, { s: t.s * 1.06, tx: t.tx - (EW * t.s * 0.03), ty: t.ty - (EH * t.s * 0.04) });
    estatePlane.getBoundingClientRect();
    setT(estatePlane, t, 2400, 'var(--ease-out)');
    syncPinsTo(t);
    await wait(1400);
    LEVELS.forEach((lvl, i) => setTimeout(() => {
      if (state.hover || state.view !== 'estate') return;
      lvl.el.classList.add('scan');
      setTimeout(() => lvl.el.classList.remove('scan'), 320);
    }, i * 240));
  }

  $('#estateImg').decode?.().then(intro, intro);
  addEventListener('load', () => setTimeout(() => {
    for (const lvl of LEVELS) preload(lvl.img);
  }, 1000));
  if (coarse) $('#hintText').textContent = 'Tap an architectural wing to explore';
})();
