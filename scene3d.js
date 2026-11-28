/* scene3d.js — «Сочный 3D-хамелеон» с фотореалистичными рендерами и 3D-брызгами */
import { createStage, THREE, seeded } from './kit/stage.js';
import { noiseField, normalMap, roughnessMap, turned, materials, dust } from './kit/props.js';

export const FLAVORS = {
  blueberry: {
    id: 'blueberry',
    name: 'Голубика Blue Berry',
    short: 'Голубика',
    origin: 'Отборный экспорт · Сладкая крупная ягода',
    pack: 'Перфорированные контейнеры с сизым налётом',
    taste: 'Десертная сладость с лёгкой ягодной свежестью',
    renderUrl: './assets/renders/render-blueberry.webp',
    bg: '#081c42',
    keyColor: '#56ccff',
    rimColor: '#29b6ff',
    fillColor: '#4ade80',
    dropColor: '#bae6fd',
    metrics: { sweet: 88, juicy: 84, crunch: 92 },
  },
  strawberry: {
    id: 'strawberry',
    name: 'Клубника Хуаюй',
    short: 'Клубника',
    origin: 'Крупный калибр · Индивидуальная сота',
    pack: 'Ячеистые лотки с мягкой защитной прокладкой',
    taste: 'Медовый аромат садовой ягоды без водянистости',
    renderUrl: './assets/renders/render-strawberry.webp',
    bg: '#440919',
    keyColor: '#ff7b93',
    rimColor: '#ff3b5c',
    fillColor: '#ffd166',
    dropColor: '#ffd6de',
    metrics: { sweet: 95, juicy: 94, crunch: 72 },
  },
  pomegranate: {
    id: 'pomegranate',
    name: 'Гранат Hermes Pomegranate',
    short: 'Гранат Hermes',
    origin: 'Премиальный сорт · Тонкая перегородка',
    pack: 'Чёрная защитная сетка и фирменная лента',
    taste: 'Глубокий рубиновый сок, насыщенная терпкая сладость',
    renderUrl: './assets/renders/render-pomegranate.webp',
    bg: '#320612',
    keyColor: '#ff667d',
    rimColor: '#ff2a4b',
    fillColor: '#f5b041',
    dropColor: '#ffc2cc',
    metrics: { sweet: 86, juicy: 98, crunch: 88 },
  },
  raspberry: {
    id: 'raspberry',
    name: 'Малина Driscoll’s',
    short: 'Малина Driscoll’s',
    origin: 'Провинция Юньнань · Лотки по 125 г',
    pack: 'Прозрачные вентилируемые лотки по 125 г в коробе',
    taste: 'Нежная тающая текстура с ярким лесным ароматом',
    renderUrl: './assets/renders/render-raspberry.webp',
    bg: '#3b092d',
    keyColor: '#ff70b8',
    rimColor: '#ff2e93',
    fillColor: '#ffe033',
    dropColor: '#ffd6ee',
    metrics: { sweet: 90, juicy: 92, crunch: 62 },
  },
  grape: {
    id: 'grape',
    name: 'Виноград Чёрный сапфир',
    short: 'Виноград Сапфир',
    origin: 'Сорт Sweet Sapphire · Без косточек',
    pack: 'Охлаждённый термобокс с защитным пакетом',
    taste: 'Хрустящая плотная мякоть с насыщенной медовой сладостью',
    renderUrl: './assets/renders/render-sapphire-grape.webp',
    bg: '#160a38',
    keyColor: '#a78bfa',
    rimColor: '#8b5cf6',
    fillColor: '#38bdf8',
    dropColor: '#ddd6fe',
    metrics: { sweet: 94, juicy: 90, crunch: 96 },
  },
  citrus: {
    id: 'citrus',
    name: 'Медовый мандарин',
    short: 'Мандарин',
    origin: 'Отборный сладкий цитрус · Без косточек',
    pack: 'Подарочные термобоксы и защитные сетки с листом',
    taste: 'Тонкая ароматная кожура и медовые сочные дольки',
    renderUrl: './assets/renders/render-mandarin.webp',
    bg: '#421b03',
    keyColor: '#ffb347',
    rimColor: '#ff8800',
    fillColor: '#65e865',
    dropColor: '#ffe8bf',
    metrics: { sweet: 93, juicy: 95, crunch: 74 },
  },
  lime: {
    id: 'lime',
    name: 'Свежий лайм на ветке',
    short: 'Лайм',
    origin: 'Живой лист · Тонкая эфирная кожура',
    pack: 'Плотные вентилируемые пакеты в термобоксе',
    taste: 'Яркая цитрусовая кислинка и насыщенный аромат для напитков и кухни',
    renderUrl: './assets/renders/render-lime.webp',
    bg: '#072e18',
    keyColor: '#86efac',
    rimColor: '#4ade80',
    fillColor: '#bef264',
    dropColor: '#dcfce7',
    metrics: { sweet: 78, juicy: 96, crunch: 82 },
  },
  mango: {
    id: 'mango',
    name: 'Королевское манго Jin Huang',
    short: 'Манго Jin Huang',
    origin: 'Крупный калибр · Индивидуальная мягкая сетка',
    pack: 'Каждый плод в мягком защитном коконе-сетке',
    taste: 'Кремовая медовая мякоть без волокон с тонкой косточкой',
    renderUrl: './assets/renders/render-mango.webp',
    bg: '#3b2104',
    keyColor: '#fde68a',
    rimColor: '#fbbf24',
    fillColor: '#fb923c',
    dropColor: '#fef3c7',
    metrics: { sweet: 96, juicy: 97, crunch: 70 },
  },
};

function makeLeafGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.24, 0.14, 0.28, 0.54, 0, 0.92);
  shape.bezierCurveTo(-0.28, 0.54, -0.24, 0.14, 0, 0);
  const geo = new THREE.ShapeGeometry(shape, 16);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = Math.sin(y * Math.PI) * 0.08 - Math.abs(x) * 0.18;
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Создаёт фотореалистичный 3D-герой: выпуклая 3D-линза/медальон с макро-рендером ягоды,
 * окружённый стеклянным преломляющим кольцом, свежими 3D-листьями и объёмными спутниками.
 */
function buildPhotorealHero(flavorCfg, textureLoader, skinNormal, skinRough) {
  const group = new THREE.Group();

  // Выпуклый 3D-медальон (передняя сферическая линза с плавным рельефом)
  const frontGeo = new THREE.SphereGeometry(1.52, 64, 48, 0, Math.PI * 2, 0, Math.PI * 0.34);
  frontGeo.rotateX(Math.PI * 0.5);
  // Преобразуем UV на сферическом сегменте так, чтобы фото ложилось идеально по кругу
  const pos = frontGeo.attributes.position;
  const uv = frontGeo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    uv.setXY(i, 0.5 + x / 2.66, 0.5 + y / 2.66);
  }
  uv.needsUpdate = true;

  const frontMat = new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    roughness: 0.24,
    clearcoat: 0.55,
    clearcoatRoughness: 0.15,
    emissive: new THREE.Color('#141414'),
    emissiveIntensity: 0.22,
  });

  let texLoaded = false;
  group.userData.loadTex = () => {
    if (texLoaded) return;
    texLoaded = true;
    textureLoader.load(
      flavorCfg.renderUrl,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        frontMat.map = tex;
        frontMat.emissiveMap = tex;
        frontMat.needsUpdate = true;
      },
      undefined,
      () => {
        frontMat.color.set(flavorCfg.rimColor);
      },
    );
  };

  const frontLens = new THREE.Mesh(frontGeo, frontMat);
  frontLens.position.z = -1.16;
  frontLens.castShadow = frontLens.receiveShadow = true;
  group.add(frontLens);

  // Обратная сторона медальона — глянцевый корпус в цвет вкуса
  const backGeo = new THREE.CylinderGeometry(1.33, 1.24, 0.22, 64);
  backGeo.rotateX(Math.PI * 0.5);
  const backMat = new THREE.MeshPhysicalMaterial({
    color: flavorCfg.bg,
    roughness: 0.26,
    roughnessMap: skinRough,
    normalMap: skinNormal,
    normalScale: new THREE.Vector2(0.3, 0.3),
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
  });
  const backBody = new THREE.Mesh(backGeo, backMat);
  backBody.position.z = -0.1;
  group.add(backBody);

  // Стеклянный преломляющий ореол-ободок по краю
  const ringGeo = new THREE.TorusGeometry(1.36, 0.065, 24, 96);
  const ringMat = materials.glass({
    color: '#ffffff',
    attenuationColor: flavorCfg.dropColor,
    attenuationDistance: 1.4,
    roughness: 0.05,
    transmission: 0.92,
    thickness: 0.45,
    dispersion: 2.0,
  });
  const glassRing = new THREE.Mesh(ringGeo, ringMat);
  glassRing.position.z = 0.02;
  group.add(glassRing);

  // Живые 3D-листья за медальоном
  const leafGeo = makeLeafGeometry();
  const leafMat = new THREE.MeshPhysicalMaterial({
    color: '#22a65b',
    roughness: 0.32,
    clearcoat: 0.48,
    side: THREE.DoubleSide,
  });
  const leafPositions = [
    { pos: [1.05, 0.85, -0.28], rot: [0.15, 0.2, -0.78], scale: 1.15 },
    { pos: [-1.1, -0.75, -0.25], rot: [-0.2, -0.15, 2.35], scale: 1.0 },
    { pos: [-0.92, 0.98, -0.32], rot: [0.22, -0.25, 0.65], scale: 0.92 },
  ];
  leafPositions.forEach((lp) => {
    const lf = new THREE.Mesh(leafGeo, leafMat);
    lf.position.set(...lp.pos);
    lf.rotation.set(...lp.rot);
    lf.scale.setScalar(lp.scale);
    group.add(lf);
  });

  // Объёмные 3D-ягодки-спутники вокруг медальона в цвет вкуса (удлинённые для сорта grape)
  const satGeo =
    flavorCfg.id === 'grape'
      ? new THREE.CapsuleGeometry(0.13, 0.34, 12, 24)
      : new THREE.SphereGeometry(0.24, 28, 22);
  if (flavorCfg.id !== 'grape') {
    satGeo.scale(1.04, 0.92, 1.04);
  }
  const satMat = new THREE.MeshPhysicalMaterial({
    color: flavorCfg.id === 'grape' ? '#24184f' : flavorCfg.rimColor,
    roughness: flavorCfg.id === 'grape' ? 0.36 : 0.25,
    normalMap: skinNormal,
    normalScale: new THREE.Vector2(0.4, 0.4),
    clearcoat: 0.9,
    sheen: flavorCfg.id === 'grape' ? 1.0 : 0.5,
    sheenColor: new THREE.Color(flavorCfg.keyColor),
  });

  const sats = [
    [1.62, -0.45, 0.35, 1.0, [0.35, 0.2, -0.4]],
    [-1.58, 0.38, 0.42, 0.88, [-0.25, 0.3, 0.55]],
    [0.55, 1.56, 0.28, 0.72, [0.4, -0.2, 0.25]],
  ];
  sats.forEach(([x, y, z, s, rot]) => {
    const m = new THREE.Mesh(satGeo, satMat);
    m.position.set(x, y, z);
    m.scale.setScalar(s);
    m.rotation.set(...rot);
    m.castShadow = true;
    group.add(m);
  });

  return group;
}

export function initFruitStage(canvas) {
  const stage = createStage({
    canvas,
    background: FLAVORS.blueberry.bg,
    fov: 28,
    tone: 'aces',
    bloom: true,
    shadows: true,
    dprMax: 2,
    pointer: true,
  });

  const { rig, look } = stage;
  Object.assign(look, {
    exposure: 1.08,
    contrast: 1.05,
    saturation: 1.1,
    vignette: 0.26,
    grain: 0.02,
    bloom: 0.14,
    bloomThreshold: 0.88,
  });
  rig.breathe = 0.012;
  rig.parallax = 0.24;

  stage.studio({
    ambient: '#162033',
    intensity: 1.25,
    lights: [
      { pos: [-5, 6, 6], size: [8, 8], intensity: 7.5, color: '#ffffff' },
      { pos: [6, 3, -3], size: [2.5, 9], intensity: 10, color: '#8ad8ff' },
      { pos: [0, -5, 5], size: [10, 3], intensity: 2.4, color: '#d8f0ff' },
    ],
  });

  const keyLight = stage.key({
    pos: [-4, 6, 7],
    color: FLAVORS.blueberry.keyColor,
    intensity: 2.0,
    softness: 4,
  });

  const rimLight = new THREE.PointLight(FLAVORS.blueberry.rimColor, 18, 18, 1.5);
  rimLight.position.set(3.4, 2.1, -2.2);
  stage.scene.add(rimLight);

  const fillLight = new THREE.PointLight(FLAVORS.blueberry.fillColor, 10, 16, 1.6);
  fillLight.position.set(-3.2, -2.0, 2.6);
  stage.scene.add(fillLight);

  const fieldFruit = noiseField(256, 7, { octaves: 4, scale: 6 });
  const skinNormal = normalMap(fieldFruit, 2.4);
  const skinRough = roughnessMap(fieldFruit, 0.22, 0.56);
  const textureLoader = new THREE.TextureLoader();

  const worldRoot = new THREE.Group();
  stage.scene.add(worldRoot);

  const models = {};
  Object.keys(FLAVORS).forEach((id) => {
    const grp = buildPhotorealHero(FLAVORS[id], textureLoader, skinNormal, skinRough);
    grp.visible = id === 'blueberry';
    grp.scale.setScalar(id === 'blueberry' ? 1 : 0.001);
    worldRoot.add(grp);
    models[id] = grp;
  });
  models.blueberry.userData.loadTex?.();
  // Остальные лёгкие WebP-текстуры догружаем мягко после первого кадра, не мешая витрине
  setTimeout(() => {
    Object.keys(models).forEach((id, i) => {
      if (id !== 'blueberry') {
        setTimeout(() => models[id].userData.loadTex?.(), i * 180);
      }
    });
  }, 1400);

  // Система 36 стеклянных 3D-капель воды (отсылка к брызгам на визитке)
  const dropGroup = new THREE.Group();
  worldRoot.add(dropGroup);

  const dropProfile = [
    [0.001, -0.18],
    [0.09, -0.15],
    [0.14, -0.05],
    [0.11, 0.08],
    [0.04, 0.22],
    [0.001, 0.34],
  ];
  const tearGeo = turned(dropProfile, 24, { smooth: true });
  const sphereDropGeo = new THREE.SphereGeometry(0.11, 20, 16);
  const dropMat = materials.glass({
    color: '#ffffff',
    attenuationColor: FLAVORS.blueberry.dropColor,
    attenuationDistance: 1.8,
    roughness: 0.04,
    transmission: 0.96,
    thickness: 0.55,
    dispersion: 2.2,
  });

  const rnd = seeded(2026);
  const drops = [];
  for (let i = 0; i < 36; i++) {
    const isTear = i % 2 === 0;
    const mesh = new THREE.Mesh(isTear ? tearGeo : sphereDropGeo, dropMat);
    const phi = Math.acos(1 - (2 * (i + 0.5)) / 36);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const baseRadius = 1.72 + rnd() * 0.92;
    const basePos = new THREE.Vector3(
      Math.sin(phi) * Math.cos(theta) * baseRadius,
      Math.cos(phi) * baseRadius * 0.85,
      Math.sin(phi) * Math.sin(theta) * baseRadius * 0.65 + 0.22,
    );
    mesh.position.copy(basePos);
    mesh.scale.setScalar(0.55 + rnd() * 0.85);
    if (isTear) {
      mesh.lookAt(basePos.clone().multiplyScalar(2));
      mesh.rotateX(Math.PI * 0.5);
    }
    dropGroup.add(mesh);
    drops.push({
      mesh,
      basePos,
      speed: 0.6 + rnd() * 0.9,
      phase: rnd() * Math.PI * 2,
    });
  }

  const mist = dust({
    count: 180,
    box: [12, 8, 8],
    center: [0, 0, 0],
    size: 0.045,
    color: '#e6f6ff',
    opacity: 0.35,
    seed: 12,
  });
  stage.scene.add(mist.points);

  const act = {
    spin: 0,
    tilt: 0,
    posX: 0.9,
    posY: 0,
    scale: 1,
    splashBurst: 0,
  };

  let currentFlavor = 'blueberry';

  stage.onTick((time) => {
    const idleFloat = Math.sin(time * 1.1) * 0.08;
    // Мягкое покачивание фотореалистичного 3D-медальона, чтобы лицо ягоды всегда смотрело на зрителя
    const gentleYaw = Math.sin(time * 0.55) * 0.24 + act.spin * 0.12;
    const gentlePitch = act.tilt + Math.cos(time * 0.45) * 0.08;

    worldRoot.position.set(act.posX, act.posY + idleFloat, 0);
    worldRoot.rotation.set(gentlePitch, gentleYaw, 0);
    worldRoot.scale.setScalar(act.scale);

    dropGroup.rotation.z = time * 0.14;
    dropGroup.rotation.y = Math.sin(time * 0.4) * 0.28;

    const burstScale = 1 + act.splashBurst * 0.95;
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      const bob = Math.sin(time * d.speed + d.phase) * 0.1;
      d.mesh.position.set(
        d.basePos.x * burstScale,
        d.basePos.y * burstScale + bob,
        d.basePos.z * burstScale,
      );
    }

    mist.tick(time);
  });

  function triggerSplash() {
    const gsap = window.gsap;
    if (!gsap) return;
    gsap.killTweensOf(act, 'splashBurst');
    gsap.fromTo(
      act,
      { splashBurst: 0.05 },
      {
        splashBurst: 1,
        duration: 0.28,
        ease: 'power2.out',
        yoyo: true,
        repeat: 1,
        onComplete: () => {
          act.splashBurst = 0;
        },
      },
    );
  }

  function setFlavor(flavorId, { burst = true } = {}) {
    if (!FLAVORS[flavorId] || flavorId === currentFlavor) {
      if (burst) triggerSplash();
      return;
    }

    models[flavorId]?.userData.loadTex?.();
    const prevId = currentFlavor;
    currentFlavor = flavorId;
    const f = FLAVORS[flavorId];
    const gsap = window.gsap;

    if (!gsap || stage.reduced) {
      models[prevId].visible = false;
      models[flavorId].visible = true;
      models[flavorId].scale.setScalar(1);
      if (stage.scene.background) stage.scene.background.set(f.bg);
      keyLight.color.set(f.keyColor);
      rimLight.color.set(f.rimColor);
      fillLight.color.set(f.fillColor);
      dropMat.attenuationColor.set(f.dropColor);
      stage.invalidate();
      return;
    }

    const targetBg = new THREE.Color(f.bg);
    if (stage.scene.background) {
      gsap.to(stage.scene.background, {
        r: targetBg.r,
        g: targetBg.g,
        b: targetBg.b,
        duration: 0.75,
        ease: 'power2.out',
      });
    }

    const kC = new THREE.Color(f.keyColor);
    const rC = new THREE.Color(f.rimColor);
    const fC = new THREE.Color(f.fillColor);
    const dC = new THREE.Color(f.dropColor);

    gsap.to(keyLight.color, { r: kC.r, g: kC.g, b: kC.b, duration: 0.65 });
    gsap.to(rimLight.color, { r: rC.r, g: rC.g, b: rC.b, duration: 0.65 });
    gsap.to(fillLight.color, { r: fC.r, g: fC.g, b: fC.b, duration: 0.65 });
    gsap.to(dropMat.attenuationColor, { r: dC.r, g: dC.g, b: dC.b, duration: 0.65 });

    const outgoing = models[prevId];
    const incoming = models[flavorId];
    gsap.killTweensOf(outgoing.scale);
    gsap.killTweensOf(incoming.scale);

    gsap.to(outgoing.scale, {
      x: 0.001,
      y: 0.001,
      z: 0.001,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: () => {
        outgoing.visible = false;
      },
    });

    incoming.visible = true;
    incoming.scale.setScalar(0.001);
    gsap.to(incoming.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 0.6,
      delay: 0.14,
      ease: 'back.out(1.6)',
    });

    if (burst) {
      triggerSplash();
    }
  }

  return {
    stage,
    act,
    rig,
    look,
    setFlavor,
    triggerSplash,
    getFlavor: () => currentFlavor,
  };
}
