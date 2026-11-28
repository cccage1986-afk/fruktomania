/* app.js — оркестрация «Фруктомания: Сочный 3D-хамелеон» */
import { createReel } from './kit/reel.js';
import { createGrade, applyLook } from './kit/grade.js';
import { typeFx } from './kit/type-fx.js';
import { initFruitStage, FLAVORS } from './scene3d.js';

const PACK_OPTIONS = ['1 уп. / проба', 'Подарочный бокс', 'Короб / Опт'];

const SHOWCASE_ITEMS = [
  {
    id: 'blueberry-jumbo',
    flavor: 'blueberry',
    category: 'berries',
    tag: 'Топ продаж',
    title: 'Голубика Blue Berry (крупный калибр)',
    meta: 'Прозрачный перфорированный бокс · С сизым пруиновым налётом',
    desc: 'Хрустящая, сладкая ягода отборного размера без мягких плодов и помятостей.',
    renderPhoto: './assets/renders/render-blueberry.png',
    livePhoto: './assets/photos/clean/blueberry-jumbo.jpg',
    sweetness: 88,
    alt: 'Крупная свежая голубика Blue Berry',
  },
  {
    id: 'strawberry-huayu',
    flavor: 'strawberry',
    category: 'berries',
    tag: 'Свежий завоз',
    title: 'Клубника Хуаюй в индивидуальных сотах',
    meta: 'Ручная укладка · Каждая ягода в мягкой ячейке',
    desc: 'Крупная спелая ягода с медовым ароматом. Защищена от трения при транспортировке.',
    renderPhoto: './assets/renders/render-strawberry.png',
    livePhoto: './assets/photos/clean/strawberry-huayu.jpg',
    sweetness: 95,
    alt: 'Отборная крупная клубника Хуаюй в индивидуальных зелёных сотах',
  },
  {
    id: 'raspberry-driscolls',
    flavor: 'raspberry',
    category: 'berries',
    tag: 'Премиум Юньнань',
    title: 'Малина Driscoll’s (оригинальные лотки 125 г)',
    meta: 'Происхождение: провинция Юньнань · Короб микс/моно',
    desc: 'Эталонная сухая ягода плотной структуры — идеально для подарков и декора десертов.',
    renderPhoto: './assets/renders/render-raspberry.png',
    livePhoto: './assets/photos/clean/raspberry-driscolls.jpg',
    sweetness: 90,
    alt: 'Свежая малина Driscoll’s по 125 г в заводской упаковке',
  },
  {
    id: 'pomegranate-hermes',
    flavor: 'pomegranate',
    category: 'exotic',
    tag: 'Хит витрины',
    title: 'Королевский гранат Hermes Pomegranate',
    meta: 'Отборный калибр · Чёрная сетка и фирменная лента',
    desc: 'Крупные тяжёлые плоды с рубиновыми зёрнами, высоким соком и тонкой перегородкой.',
    renderPhoto: './assets/renders/render-pomegranate.png',
    livePhoto: './assets/photos/clean/pomegranate-hermes.jpg',
    sweetness: 86,
    alt: 'Крупные красные гранаты Hermes Pomegranate в чёрной защитной сетке',
  },
  {
    id: 'mandarins-sweet',
    flavor: 'citrus',
    category: 'exotic',
    tag: 'Сладкий цитрус',
    title: 'Медовые мандарины в сетках и боксах',
    meta: 'Тонкая кожура · С зелёным листом и защитой плодов',
    desc: 'Ароматные сладкие мандарины без косточек — в подарочных термобоксах и на вес.',
    renderPhoto: './assets/renders/render-mandarin.png',
    livePhoto: './assets/photos/clean/mandarins-sweet.jpg',
    sweetness: 93,
    alt: 'Свежие оранжевые мандарины в термобоксах и сетках',
  },
  {
    id: 'fresh-lime',
    flavor: 'lime',
    category: 'exotic',
    tag: 'С живым листом',
    title: 'Свежий лайм на ветке',
    meta: 'Отборный калибр · Яркий эфирный аромат кожуры',
    desc: 'Сочный зелёный лайм прямого завоза со свежими листьями — для напитков, чая и кухни.',
    renderPhoto: './assets/renders/render-lime.png',
    livePhoto: './assets/photos/clean/lime-only.jpg',
    sweetness: 78,
    alt: 'Свежий зелёный лайм на ветке с листьями в упаковке',
  },
  {
    id: 'mango-jinhuang',
    flavor: 'mango',
    category: 'exotic',
    tag: 'Медовая экзотика',
    title: 'Королевское манго Jin Huang',
    meta: 'Крупный плод · В мягкой жёлтой защитной сетке',
    desc: 'Спелое золотистое манго сорта Jin Huang с нежной кремовой мякотью без волокон.',
    renderPhoto: './assets/renders/render-mango.png',
    livePhoto: './assets/photos/clean/mango-only.jpg',
    sweetness: 96,
    alt: 'Крупное золотистое манго Jin Huang в защитной сетке',
  },
  {
    id: 'blackcurrant-jumbo',
    flavor: 'blueberry',
    category: 'berries',
    tag: 'Редкая позиция',
    title: 'Отборная крупная чёрная смородина',
    meta: 'Контроль свежести · Глянцевая кожица и яркий аромат',
    desc: 'Крупные плотные ягоды чёрной смородины с насыщенным кисло-сладким вкусом и блестящей кожицей.',
    renderPhoto: './assets/renders/render-blackcurrant.png',
    livePhoto: './assets/photos/clean/black-grape-exotic.jpg',
    sweetness: 82,
    alt: 'Крупная отборная чёрная смородина в перфорированном белом ящике',
  },
  {
    id: 'grape-sapphire',
    flavor: 'grape',
    category: 'berries',
    tag: 'Сладкий хруст',
    title: 'Виноград Чёрный сапфир (Дамские пальчики)',
    meta: 'Без косточек · Удлинённая ягода в термобоксе',
    desc: 'Знаменитый хрустящий сорт Sweet Sapphire с плотной мякотью, медовой сладостью и тонкой кожицей.',
    renderPhoto: './assets/renders/render-sapphire-grape.png',
    livePhoto: './assets/photos/clean/grape-sapphire.jpg',
    sweetness: 94,
    alt: 'Удлинённый чёрный бессемянный виноград Чёрный сапфир в термобоксе',
  },
];

const FLAVOR_ORDER = ['blueberry', 'strawberry', 'pomegranate', 'raspberry', 'grape', 'citrus', 'lime', 'mango'];

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LenisCtor = window.Lenis || null;
const lenis = !reducedMotion && LenisCtor ? new LenisCtor({ autoRaf: false, lerp: 0.1 }) : null;

const reel = createReel({ lenis, reducedMotion });
const stageCtrl = initFruitStage(document.querySelector('#stage'));
const { stage, act, rig } = stageCtrl;

const grade = createGrade({
  clock: reel,
  targets: '.fruit-photo-btn img',
  spec: {
    palette: ['#081c42', '#29b6ff', '#ff3b5c', '#ffffff'],
    ground: '#081c42',
    ink: '#ffffff',
  },
});
applyLook(grade.look, {
  contrast: 1.06,
  saturation: 1.1,
  temperature: 0.03,
  highlights: '#fff6eb',
  shadows: '#141e36',
});
grade.update();

// Состояние заказа, фасовок и выбранного режима фото на карточке
const selectedItems = new Map([['Голубика Blue Berry (крупный калибр)', '1 уп. / проба']]);
const cardViewMode = new Map(); // id -> 'render' | 'live' (по умолчанию 'render' — фотореалистичный студийный вид)
const cardPackMode = new Map(); // id -> '1 уп. / проба' | 'Подарочный бокс' | 'Короб / Опт'
let manualFlavorLockUntil = 0;

/* ---------- Управление вкусом («Сочный 3D-хамелеон») ---------- */
const heroFlavorName = document.querySelector('#hero-flavor-name');
const heroFlavorOrigin = document.querySelector('#hero-flavor-origin');
const heroFlavorPack = document.querySelector('#hero-flavor-pack');

const anatomyTitle = document.querySelector('#anatomy-title');
const anatomyOrigin = document.querySelector('#anatomy-origin');
const anatomyPack = document.querySelector('#anatomy-pack');
const anatomyTaste = document.querySelector('#anatomy-taste');
const anatomyAddBtn = document.querySelector('#anatomy-add-btn');
const meterSweet = document.querySelector('#meter-sweet');
const meterJuicy = document.querySelector('#meter-juicy');
const meterCrunch = document.querySelector('#meter-crunch');
const meterSweetVal = document.querySelector('#meter-sweet-val');
const meterJuicyVal = document.querySelector('#meter-juicy-val');
const meterCrunchVal = document.querySelector('#meter-crunch-val');

function applyFlavorUI(flavorId, { burst = true, manual = false } = {}) {
  const f = FLAVORS[flavorId];
  if (!f) return;

  if (manual) {
    manualFlavorLockUntil = performance.now() + 4500;
  }

  document.documentElement.setAttribute('data-flavor', flavorId);
  stageCtrl.setFlavor(flavorId, { burst });

  document.querySelectorAll('[data-flavor-select]').forEach((btn) => {
    const active = btn.getAttribute('data-flavor-select') === flavorId;
    if (btn.hasAttribute('aria-pressed')) btn.setAttribute('aria-pressed', String(active));
    if (btn.hasAttribute('aria-selected')) btn.setAttribute('aria-selected', String(active));
  });

  if (heroFlavorName) heroFlavorName.textContent = f.name;
  if (heroFlavorOrigin) heroFlavorOrigin.textContent = f.origin;
  if (heroFlavorPack) heroFlavorPack.textContent = f.pack;

  if (anatomyTitle) anatomyTitle.textContent = f.name;
  if (anatomyOrigin) anatomyOrigin.textContent = f.origin;
  if (anatomyPack) anatomyPack.textContent = f.pack;
  if (anatomyTaste) anatomyTaste.textContent = f.taste;
  if (anatomyAddBtn) anatomyAddBtn.dataset.itemName = f.name;

  if (meterSweet && meterSweetVal) {
    meterSweet.style.transform = `scaleX(${f.metrics.sweet / 100})`;
    meterSweetVal.textContent = `${f.metrics.sweet}%`;
  }
  if (meterJuicy && meterJuicyVal) {
    meterJuicy.style.transform = `scaleX(${f.metrics.juicy / 100})`;
    meterJuicyVal.textContent = `${f.metrics.juicy}%`;
  }
  if (meterCrunch && meterCrunchVal) {
    meterCrunch.style.transform = `scaleX(${f.metrics.crunch / 100})`;
    meterCrunchVal.textContent = `${f.metrics.crunch}%`;
  }
}

document.querySelectorAll('[data-flavor-select]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-flavor-select');
    applyFlavorUI(id, { burst: true, manual: true });
  });
});

document.querySelector('#splash-trigger')?.addEventListener('click', () => {
  stageCtrl.triggerSplash();
});

/* ---------- Сценарий сцен createReel ---------- */
const pose = (o) => ({
  x: 0.4,
  y: 0.15,
  z: 8.2,
  lookX: 0.4,
  lookY: 0,
  lookZ: 0,
  fov: 28,
  roll: 0,
  ...o,
});

reel.intro((tl) => {
  if (!reducedMotion) {
    tl.from('.arrival-anim', {
      y: 28,
      opacity: 0,
      duration: 0.9,
      stagger: 0.08,
      ease: 'power3.out',
    });
  }
});

reel.scene('arrival', ({ main }) => {
  main
    .fromTo(rig, pose({ x: 0.6, y: 0.25, z: 9.2, lookX: -0.7, fov: 28 }), pose({ x: 0.1, y: 0.1, z: 7.4, lookX: -0.45, fov: 26 }), 0)
    .fromTo(act, { posX: 1.15, posY: 0.05, spin: -0.4, scale: 1 }, { posX: 0.95, posY: 0.1, spin: 0.8, scale: 1.08 }, 0);
});

reel.scene('manifesto', ({ enter, main, frame, q }) => {
  enter
    .fromTo(frame, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', ease: 'power2.inOut' }, 0)
    .fromTo(rig, pose({ x: 0.1, y: 0.1, z: 7.4, lookX: -0.45 }), pose({ x: -1.4, y: 0.4, z: 6.2, lookX: 0.2, fov: 25 }), 0);

  main
    .fromTo(rig, pose({ x: -1.4, y: 0.4, z: 6.2, lookX: 0.2, fov: 25 }), pose({ x: 1.1, y: -0.2, z: 5.8, lookX: 0.3, fov: 24 }), 0)
    .fromTo(act, { posX: 0.95, posY: 0.1, spin: 0.8, scale: 1.08 }, { posX: -0.8, posY: 0, spin: 2.3, scale: 1.14 }, 0)
    .from(q('.stat-card'), { opacity: 0, y: 24, stagger: 0.12, duration: 0.28, ease: 'power2.out' }, 0.15);
});

reel.scene('anatomy', ({ enter, main }) => {
  enter.fromTo(
    rig,
    pose({ x: 1.1, y: -0.2, z: 5.8, lookX: 0.3 }),
    pose({ x: -1.1, y: 0.15, z: 6.8, lookX: 0.75, fov: 26 }),
    0,
  );
  main
    .fromTo(
      rig,
      pose({ x: -1.1, y: 0.15, z: 6.8, lookX: 0.75, fov: 26 }),
      pose({ x: -1.6, y: 0.35, z: 6.4, lookX: 0.85, fov: 26 }),
      0,
    )
    .fromTo(act, { posX: -0.8, posY: 0, spin: 2.3, scale: 1.14 }, { posX: -1.1, posY: 0.05, spin: 4.5, scale: 1.08 }, 0);
});

reel.scene('order', ({ enter, main }) => {
  enter.fromTo(
    rig,
    pose({ x: -1.6, y: 0.35, z: 6.4, lookX: 0.85 }),
    pose({ x: 0, y: 0.15, z: 9.8, lookX: 0, fov: 30 }),
    0,
  );
  main
    .fromTo(rig, pose({ x: 0, y: 0.15, z: 9.8, lookX: 0, fov: 30 }), pose({ x: 0.4, y: 0.2, z: 8.6, lookX: 0, fov: 29 }), 0)
    .fromTo(act, { posX: -1.1, posY: 0.05, spin: 4.5, scale: 1.08 }, { posX: 0, posY: 0.25, spin: 5.6, scale: 0.92 }, 0);
});

typeFx.defaults({ font: 'inherit', weight: 'inherit' });
[
  { el: document.querySelector('#odo-positions'), val: 9 },
  { el: document.querySelector('#odo-weight'), val: 125 },
  { el: document.querySelector('#odo-control'), val: 100 },
].forEach(({ el, val }) => {
  if (!el) return;
  const fx = typeFx(el, 'odometer', { value: val, zeros: false });
  fx.p = 1;
});

/* ---------- Tagline Reveal (B11) ---------- */
const taglineEl = document.querySelector('#tagline-reveal');
let taglineWords = [];
if (taglineEl) {
  const words = taglineEl.textContent.trim().split(/\s+/);
  taglineEl.innerHTML = words.map((w) => `<span class="tagline-word">${w}</span>`).join(' ');
  taglineWords = [...taglineEl.querySelectorAll('.tagline-word')];
  if (reducedMotion) {
    taglineWords.forEach((w) => w.classList.add('is-lit'));
  }
}

/* ---------- Синхронизация каждого кадра reel ---------- */
const dockWrap = document.querySelector('#chameleon-dock-wrap');
const navLinks = [...document.querySelectorAll('.nav-links a')];
let lastAutoFlavor = 'blueberry';

reel.onFrame((f) => {
  const sceneName = f.scene?.name || 'arrival';

  const isOpaqueFlow = sceneName === 'showcase' || sceneName === 'workflow';
  stage.enabled = !isOpaqueFlow;
  if (stage.enabled) {
    stage.render(f.time, { force: true });
  }

  if (dockWrap) {
    dockWrap.classList.toggle('is-hidden', sceneName === 'order');
  }

  navLinks.forEach((a) => {
    const href = a.getAttribute('href')?.replace('#', '');
    a.setAttribute('aria-current', href === sceneName ? 'true' : 'false');
  });

  if (!reducedMotion && taglineWords.length && sceneName === 'manifesto') {
    const p = Math.min(1, Math.max(0, (f.sceneProgress - 0.05) / 0.72));
    const litCount = Math.floor(p * taglineWords.length);
    taglineWords.forEach((w, idx) => {
      w.classList.toggle('is-lit', idx <= litCount);
    });
  }

  if (!reducedMotion && performance.now() > manualFlavorLockUntil) {
    let target = lastAutoFlavor;
    if (sceneName === 'arrival') target = 'blueberry';
    else if (sceneName === 'manifesto') target = 'strawberry';
    else if (sceneName === 'anatomy') {
      const idx = Math.min(FLAVOR_ORDER.length - 1, Math.floor(f.sceneProgress * FLAVOR_ORDER.length));
      target = FLAVOR_ORDER[idx];
    }
    if (target !== lastAutoFlavor) {
      lastAutoFlavor = target;
      applyFlavorUI(target, { burst: true, manual: false });
    }
  }
});

reel.start();
applyFlavorUI('blueberry', { burst: false, manual: false });

if (!reducedMotion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll('.reveal-block').forEach((el) => io.observe(el));
} else {
  document.querySelectorAll('.reveal-block').forEach((el) => el.classList.add('is-visible'));
}

/* ---------- Премиальная витрина (Студийный 3D-вид ⇄ Живой ящик + фасовки + 3D-tilt) ---------- */
const showcaseGrid = document.querySelector('#showcase-grid');
const lightboxDialog = document.querySelector('#photo-lightbox');
const lightboxImg = document.querySelector('#lightbox-img');
const lightboxTitle = document.querySelector('#lightbox-title');
const lightboxCaption = document.querySelector('#lightbox-caption');
const lightboxAddBtn = document.querySelector('#lightbox-add-btn');

let activeFilter = 'all';

function renderShowcase(filter = 'all') {
  if (!showcaseGrid) return;
  activeFilter = filter;
  const list = filter === 'all' ? SHOWCASE_ITEMS : SHOWCASE_ITEMS.filter((x) => x.category === filter);

  showcaseGrid.innerHTML = list
    .map((item) => {
      const mode = cardViewMode.get(item.id) || 'render';
      const mainSrc = mode === 'render' ? item.renderPhoto : item.livePhoto;
      const altThumbSrc = mode === 'render' ? item.livePhoto : item.renderPhoto;
      const switchLabel = mode === 'render' ? 'Живой ящик' : '3D-рендер';
      const activePack = cardPackMode.get(item.id) || PACK_OPTIONS[0];
      const inOrder = selectedItems.has(item.title);
      const isBrand = item.category === 'brand';

      return `
      <article class="fruit-card" data-card-id="${item.id}" data-flavor-card="${item.flavor}">
        <div class="fruit-photo-wrap">
          <button
            type="button"
            class="fruit-photo-btn"
            data-open-lightbox="${item.id}"
            aria-label="Открыть фото крупно: ${item.title}"
          >
            <img src="${mainSrc}" alt="${item.alt}" loading="lazy" />
            <span class="photo-tag caption-3">${item.tag}</span>
            <span class="photo-zoom-hint" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="7"></circle>
                <path d="M21 21l-4.35-4.35M11 8v6M8 11h6"></path>
              </svg>
            </span>
          </button>

          <button
            type="button"
            class="view-switch-btn caption-4"
            data-switch-view="${item.id}"
            title="Переключить вид: 3D-рендер или живое фото ящика"
          >
            <img class="view-switch-thumb" src="${altThumbSrc}" alt="" aria-hidden="true" />
            <span>${switchLabel}</span>
          </button>
        </div>

        <div class="fruit-card-body">
          <div class="fruit-card-meta caption-3">${item.meta}</div>
          <h3 class="title-2">${item.title}</h3>
          <p class="fruit-card-desc body-6">${item.desc}</p>

          ${
            !isBrand
              ? `
          <div class="card-taste-row" title="Уровень сладости и сочности">
            <span class="caption-4" style="color: var(--ink-dim)">Сладость</span>
            <div class="card-taste-bar">
              <div class="card-taste-fill" style="width: ${item.sweetness}%"></div>
            </div>
            <span class="mono caption-4">${item.sweetness}%</span>
          </div>

          <div class="pack-pills" role="group" aria-label="Фасовка для ${item.title}">
            ${PACK_OPTIONS.map(
              (pk) => `
              <button
                type="button"
                class="pack-pill caption-5"
                data-pick-pack="${item.id}"
                data-pack-val="${pk}"
                aria-pressed="${String(activePack === pk)}"
              >${pk}</button>`,
            ).join('')}
          </div>`
              : ''
          }

          <div class="fruit-card-actions">
            <button
              type="button"
              class="btn ${inOrder ? 'btn-primary' : 'btn-ghost'} button-sm"
              data-toggle-item="${item.title}"
              data-item-id="${item.id}"
              data-item-flavor="${item.flavor}"
            >
              ${inOrder ? 'В заявке ✓' : 'Добавить в заявку'}
            </button>
          </div>
        </div>
      </article>`;
    })
    .join('');

  bindCardTilt();
  grade.measure();
}

function bindCardTilt() {
  if (reducedMotion || matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.fruit-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 5).toFixed(2)}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

document.querySelectorAll('[data-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const f = btn.getAttribute('data-filter');
    document.querySelectorAll('[data-filter]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderShowcase(f);
  });
});

/* ---------- Тост, корзина-заявка и синхронизация ---------- */
const toastEl = document.querySelector('#toast');
let toastTimer = null;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
}

function syncOrderState() {
  const countEl = document.querySelector('#nav-cart-count');
  if (countEl) countEl.textContent = String(selectedItems.size);

  document.querySelectorAll('input[name="order-fruit"]').forEach((cb) => {
    cb.checked = selectedItems.has(cb.value);
  });

  renderShowcase(activeFilter);
  updateOrderSummary();
}

function toggleOrderItem(name, itemId, flavorId) {
  if (!name) return;
  if (selectedItems.has(name)) {
    selectedItems.delete(name);
    showToast(`Убрано из заявки: ${name}`);
  } else {
    const pack = (itemId && cardPackMode.get(itemId)) || PACK_OPTIONS[0];
    selectedItems.set(name, pack);
    if (flavorId) applyFlavorUI(flavorId, { burst: true, manual: true });
    showToast(`Добавлено (${pack}): ${name}`);
  }
  syncOrderState();
}

document.addEventListener('click', (e) => {
  const switchBtn = e.target.closest('[data-switch-view]');
  if (switchBtn) {
    const id = switchBtn.getAttribute('data-switch-view');
    const cur = cardViewMode.get(id) || 'render';
    cardViewMode.set(id, cur === 'render' ? 'live' : 'render');
    renderShowcase(activeFilter);
    return;
  }

  const packBtn = e.target.closest('[data-pick-pack]');
  if (packBtn) {
    const id = packBtn.getAttribute('data-pick-pack');
    const val = packBtn.getAttribute('data-pack-val');
    cardPackMode.set(id, val);
    const item = SHOWCASE_ITEMS.find((x) => x.id === id);
    if (item && selectedItems.has(item.title)) {
      selectedItems.set(item.title, val);
    }
    renderShowcase(activeFilter);
    return;
  }

  const toggleBtn = e.target.closest('[data-toggle-item]');
  if (toggleBtn) {
    toggleOrderItem(
      toggleBtn.getAttribute('data-toggle-item'),
      toggleBtn.getAttribute('data-item-id'),
      toggleBtn.getAttribute('data-item-flavor'),
    );
    return;
  }

  const lbBtn = e.target.closest('[data-open-lightbox]');
  if (lbBtn) {
    const item = SHOWCASE_ITEMS.find((x) => x.id === lbBtn.getAttribute('data-open-lightbox'));
    if (item && lightboxDialog) {
      const mode = cardViewMode.get(item.id) || 'render';
      lightboxImg.src = mode === 'render' ? item.renderPhoto : item.livePhoto;
      lightboxImg.alt = item.alt;
      lightboxTitle.textContent = item.title;
      lightboxCaption.textContent = `${item.meta}. ${item.desc}`;
      lightboxAddBtn.dataset.itemName = item.title;
      lightboxAddBtn.dataset.itemId = item.id;
      lightboxAddBtn.dataset.itemFlavor = item.flavor;
      lightboxAddBtn.textContent = selectedItems.has(item.title) ? 'Уже в заявке' : 'Добавить в заявку';
      applyFlavorUI(item.flavor, { burst: false, manual: true });
      lightboxDialog.showModal();
    }
  }
});

anatomyAddBtn?.addEventListener('click', () => {
  const name = anatomyAddBtn.dataset.itemName || 'Голубика Blue Berry';
  if (!selectedItems.has(name)) {
    selectedItems.set(name, '1 уп. / проба');
    syncOrderState();
  }
  showToast(`Добавлено в заявку: ${name}`);
});

lightboxAddBtn?.addEventListener('click', () => {
  const name = lightboxAddBtn.dataset.itemName;
  const id = lightboxAddBtn.dataset.itemId;
  if (name && !selectedItems.has(name)) {
    selectedItems.set(name, (id && cardPackMode.get(id)) || PACK_OPTIONS[0]);
    syncOrderState();
    showToast(`Добавлено в заявку: ${name}`);
  }
  lightboxDialog?.close();
});

document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.closest('dialog')?.close();
  });
});

document.querySelectorAll('dialog.modal').forEach((dlg) => {
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
});

/* ---------- FAQ аккордеон ---------- */
document.querySelectorAll('.faq-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.setAttribute('aria-expanded', String(!expanded));
    if (panel) panel.hidden = expanded;
  });
});

/* ---------- Мобильное меню ---------- */
const menuToggle = document.querySelector('#menu-toggle');
const mobileDrawer = document.querySelector('#mobile-drawer');

function setMobileMenu(open) {
  if (!menuToggle || !mobileDrawer) return;
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileDrawer.classList.toggle('is-open', open);
  mobileDrawer.hidden = !open;
}

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  setMobileMenu(!isOpen);
});

mobileDrawer?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMobileMenu(false));
});

/* ---------- Конструктор заявки в WhatsApp / Копирование ---------- */
const orderForm = document.querySelector('#order-form');
const nameInput = document.querySelector('#client-name');
const nameError = document.querySelector('#client-name-error');
const formatSelect = document.querySelector('#order-format');
const commentInput = document.querySelector('#order-comment');
const orderPreview = document.querySelector('#order-preview');
const copyBtn = document.querySelector('#copy-order-btn');
const orderStatus = document.querySelector('#order-status');
const privacyBtn = document.querySelector('#open-privacy');
const privacyDialog = document.querySelector('#privacy-dialog');

privacyBtn?.addEventListener('click', () => privacyDialog?.showModal());

document.querySelectorAll('input[name="order-fruit"]').forEach((cb) => {
  cb.addEventListener('change', () => {
    if (cb.checked) selectedItems.set(cb.value, PACK_OPTIONS[0]);
    else selectedItems.delete(cb.value);
    syncOrderState();
  });
});

function buildOrderMessage() {
  const clientName = nameInput?.value.trim() || 'Гость сайта';
  const format = formatSelect?.value || 'Для себя / В подарок';
  const entries = selectedItems.size
    ? [...selectedItems.entries()].map(([title, pack], i) => `${i + 1}. ${title} [${pack}]`)
    : ['Хочу уточнить наличие по свежему завозу'];
  const comment = commentInput?.value.trim();

  const lines = [
    'Здравствуйте, Фруктомания!',
    `Имя: ${clientName}`,
    `Формат: ${format}`,
    `Выбранные позиции (${selectedItems.size}):`,
    ...entries,
  ];
  if (comment) lines.push(`Комментарий: ${comment}`);
  return lines.join('\n');
}

function updateOrderSummary() {
  if (orderPreview) {
    orderPreview.textContent = `Выбрано позиций: ${selectedItems.size}`;
  }
}

nameInput?.addEventListener('input', () => {
  if (nameError) nameError.textContent = '';
});

orderForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = nameInput?.value.trim() || '';
  if (val.length < 2) {
    if (nameError) nameError.textContent = 'Укажите ваше имя (минимум 2 символа).';
    nameInput?.focus();
    return;
  }

  const text = buildOrderMessage();
  const waUrl = `https://wa.me/79248430102?text=${encodeURIComponent(text)}`;
  if (orderStatus) {
    orderStatus.hidden = false;
    orderStatus.textContent = 'Заявка сформирована. Открываем WhatsApp для отправки на +7 (924) 843-01-02.';
  }
  window.open(waUrl, '_blank', 'noopener,noreferrer');
});

copyBtn?.addEventListener('click', async () => {
  const text = buildOrderMessage();
  try {
    await navigator.clipboard.writeText(text);
    showToast('Текст заявки скопирован в буфер обмена');
  } catch {
    showToast('Не удалось скопировать автоматически — используйте кнопку WhatsApp');
  }
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const id = anchor.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  });
});

syncOrderState();
