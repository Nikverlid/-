import {
  BoxGeometry, Color, CylinderGeometry, DirectionalLight, ExtrudeGeometry,
  Group, HemisphereLight, Mesh, MeshStandardMaterial, OrthographicCamera,
  PCFSoftShadowMap, PointLight, Scene, Shape, TorusGeometry, Vector3, WebGLRenderer
} from './vendor/three-scope.min.mjs';

const TAU = Math.PI * 2;
const standard = (color, roughness = .4, metalness = 0) => new MeshStandardMaterial({ color, roughness, metalness });

function mesh(parent, geometry, material, x, y, z) {
  const part = new Mesh(geometry, material);
  part.position.set(x, y, z);
  part.castShadow = true;
  part.receiveShadow = true;
  parent.add(part);
  return part;
}

function group(parent, x, y, z) {
  const part = new Group();
  part.position.set(x, y, z);
  parent.add(part);
  return part;
}

function cylinder(parent, radius, length, material, x = 0, y = 0, z = 0, upper = radius) {
  return mesh(parent, new CylinderGeometry(upper, radius, length, 48), material, x, y, z);
}

function box(parent, width, height, depth, material, x, y, z) {
  return mesh(parent, new BoxGeometry(width, height, depth), material, x, y, z);
}

function roundedFootprint(width, depth, radius) {
  const x = width / 2, z = depth / 2;
  const outline = new Shape();
  outline.moveTo(-x + radius, -z);
  outline.lineTo(x - radius, -z);
  outline.quadraticCurveTo(x, -z, x, -z + radius);
  outline.lineTo(x, z - radius);
  outline.quadraticCurveTo(x, z, x - radius, z);
  outline.lineTo(-x + radius, z);
  outline.quadraticCurveTo(-x, z, -x, z - radius);
  outline.lineTo(-x, -z + radius);
  outline.quadraticCurveTo(-x, -z, -x + radius, -z);
  return outline;
}

function slab(parent, width, depth, thickness, radius, material, x, y, z) {
  const shape = roundedFootprint(width, depth, radius);
  const geometry = new ExtrudeGeometry(shape, {
    depth: thickness, bevelEnabled: true, bevelSize: radius / 5,
    bevelThickness: radius / 5, bevelSegments: 3, steps: 1, curveSegments: 12
  });
  const result = mesh(parent, geometry, material, x, y, z);
  result.rotation.x = -Math.PI / 2;
  return result;
}

function knob(parent, radius, thickness, material, trim, x, y, z) {
  const dial = group(parent, x, y, z);
  const face = cylinder(dial, radius, thickness, material);
  face.rotation.x = Math.PI / 2;
  cylinder(dial, radius * .75, .018, trim, 0, 0, thickness * .53).rotation.x = Math.PI / 2;
  for (let i = 0; i < 32; i++) {
    const angle = TAU * i / 32;
    const grip = box(dial, radius * .12, radius * .09, thickness * .9, material,
      -Math.sin(angle) * radius, Math.cos(angle) * radius, 0);
    grip.rotation.z = angle;
  }
  box(dial, radius * .11, radius * .39, .012, standard('#f5e1b5'), 0, radius * .49, thickness * .62);
  return dial;
}

function makeMicroscope(scene) {
  const stand = group(scene, 0, 0, 0);
  const enamel = standard('#e5deca', .28);
  const ivory = standard('#f3eee1', .32);
  const rubber = standard('#141616', .68);
  const graphite = standard('#262c2a', .39, .17);
  const silver = standard('#bbc1c0', .24, .58);
  const polished = standard('#efeeea', .18, .42);
  const lens = standard('#263b3b', .12, .48);
  const aperture = standard('#d3b88a', .29, .16);
  const lampGlass = new MeshStandardMaterial({ color: '#b7ab8f', roughness: .34, emissive: '#ffac4f', emissiveIntensity: 0 });

  slab(stand, 2.92, 1.77, .12, .2, rubber, -.08, .02, 0);
  slab(stand, 2.87, 1.73, .24, .21, enamel, -.08, .15, 0);
  slab(stand, 2.64, 1.54, .08, .2, ivory, -.08, .38, 0);

  const arm = new Shape();
  arm.moveTo(-1.39, .39);
  arm.bezierCurveTo(-1.65, 1.22, -1.63, 2.35, -1.35, 2.91);
  arm.bezierCurveTo(-1.11, 3.40, -.54, 3.48, .01, 3.4);
  arm.lineTo(.41, 3.26);
  arm.lineTo(.36, 2.99);
  arm.bezierCurveTo(-.12, 3.09, -.75, 2.99, -.95, 2.62);
  arm.bezierCurveTo(-1.19, 2.15, -1.19, 1.25, -1.01, .69);
  arm.lineTo(-.77, .44);
  arm.lineTo(-1.39, .39);
  mesh(stand, new ExtrudeGeometry(arm, {
    depth: .62, bevelSize: .09, bevelThickness: .1, bevelSegments: 5, steps: 1, curveSegments: 24
  }), enamel, 0, 0, -.38);

  const lampX = .4;
  cylinder(stand, .42, .11, graphite, lampX, .5, 0);
  cylinder(stand, .35, .11, rubber, lampX, .59, 0, .32);
  cylinder(stand, .264, .023, aperture, lampX, .661, 0);
  cylinder(stand, .225, .025, lampGlass, lampX, .678, 0);
  const light = new PointLight('#ffbc74', 0, 1.15, 1.7);
  light.position.set(lampX, .78, 0);
  stand.add(light);
  const lightDial = knob(stand, .155, .095, rubber, graphite, .77, .295, .889);

  slab(stand, .7, .78, .15, .12, graphite, -.79, 1.43, -.04);
  const focusDial = knob(stand, .286, .17, rubber, graphite, -1.16, 1.36, .44);
  knob(focusDial, .156, .07, graphite, rubber, 0, 0, .124);

  const stage = group(stand, .29, 1.69, 0);
  slab(stage, 1.94, 1.57, .13, .11, graphite, 0, -.15, 0);
  slab(stage, 1.88, 1.51, .044, .08, rubber, 0, -.032, 0);
  cylinder(stage, .22, .131, graphite, .1, -.21, 0);
  cylinder(stage, .15, .08, lens, .1, -.284, 0);
  cylinder(stage, .125, .014, standard('#494238', .6), .1, .018, 0);
  const carrier = group(stage, 0, 0, 0);
  box(carrier, 1.54, .058, .10, silver, -.025, .049, -.585);
  for (const x of [-.66, .64]) box(carrier, .13, .075, .35, silver, x, .047, -.425);
  const clamp = group(carrier, -.60, .064, -.42);
  box(clamp, .12, .03, .57, polished, .025, 0, .195);
  const slide = group(carrier, .17, .043, .12);
  const glass = new MeshStandardMaterial({
    color: '#aff7e9', transparent: true, opacity: .53, roughness: .18, metalness: .05
  });
  const slideGlass = slab(slide, .94, .36, .012, .027, glass, 0, 0, 0);
  slideGlass.castShadow = false;
  slab(slide, .285, .255, .012, .028, standard('#e8e4d7'), -.306, .018, 0);
  cylinder(slide, .102, .013, standard('#b6859d', .56), .085, .022, 0);
  slab(slide, .238, .21, .006, .018, glass, .085, .031, 0);

  const head = group(stand, .18, 3.12, -.18);
  slab(head, .97, .86, .28, .17, graphite, 0, -.165, 0);
  slab(head, .91, .77, .12, .16, ivory, 0, .096, -.04);
  slab(head, .98, .83, .11, .13, graphite, 0, .216, -.10);
  for (const x of [-.24, .24]) {
    const scope = group(head, x, .34, -.095);
    scope.rotation.x = -.52;
    cylinder(scope, .163, .32, graphite, 0, .12, 0);
    cylinder(scope, .148, .28, rubber, 0, .35, 0);
    cylinder(scope, .163, .065, rubber, 0, .51, 0);
    cylinder(scope, .113, .01, lens, 0, .546, 0);
    const rim = mesh(scope, new TorusGeometry(.127, .025, 12, 40), graphite, 0, .542, 0);
    rim.rotation.x = Math.PI / 2;
  }

  const turret = group(stand, .40, 2.73, -.045);
  cylinder(stand, .242, .24, graphite, .40, 2.84, -.045);
  cylinder(turret, .452, .14, graphite, 0, -.04, 0, .416);
  cylinder(turret, .405, .088, silver, 0, -.119, 0, .442);
  for (const [i, color, length] of [[0, '#ab5142', .27], [1, '#d7a643', .38], [2, '#4e789f', .43]]) {
    const angle = i * TAU / 3;
    const objective = group(turret, Math.sin(angle) * .255, -.18, Math.cos(angle) * .247);
    objective.rotation.z = -Math.sin(angle) * .31;
    objective.rotation.x = Math.cos(angle) * .28;
    cylinder(objective, .126, .096, polished, 0, -.035, 0, .147);
    cylinder(objective, .106, length - .106, silver, 0, -length * .5, 0, .123);
    cylinder(objective, .113, .025, standard(color, .36), 0, -length + .081, 0);
    cylinder(objective, .082, .045, graphite, 0, -length + .024, 0, .105);
    cylinder(objective, .055, .011, lens, 0, -length, 0);
  }

  return { lampGlass, light, lightDial, focusDial, stage, carrier, slide, clamp, turret };
}

const setupStates = [
  { light: 0, slide: 1.21, turret: 0, centre: 0, focus: 0 },
  { light: 1, slide: 1.21, turret: 0, centre: 0, focus: 0 },
  { light: 1, slide: 0, turret: 0, centre: 0, focus: 0 },
  { light: 1, slide: 0, turret: -TAU / 3, centre: 0, focus: 0 },
  { light: 1, slide: 0, turret: -TAU / 3, centre: 1, focus: 0 },
  { light: 1, slide: 0, turret: -TAU / 3, centre: 1, focus: 1 }
];

export function mountScope(canvas, initialStage, reducedMotion) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setClearColor(new Color('#ffffff'), 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene();
  const camera = new OrthographicCamera(-2, 2, 2, -2, .1, 100);
  camera.position.set(4.5, 4.12, 8.6);
  camera.lookAt(new Vector3(-.06, 1.97, 0));
  const parts = makeMicroscope(scene);

  scene.add(new HemisphereLight('#fff8e9', '#536650', 2.15));
  const key = new DirectionalLight('#fff0df', 3.05);
  key.position.set(-3.5, 6.6, 4.0);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -3; key.shadow.camera.right = 3;
  key.shadow.camera.top = 4; key.shadow.camera.bottom = -4;
  key.shadow.normalBias = .018;
  scene.add(key);
  const rim = new DirectionalLight('#d9e7ed', 1.65);
  rim.position.set(1, 3.7, -4.4);
  scene.add(rim);

  let frame = 0;
  let values = { ...setupStates[initialStage] };

  function update(v, stage, t = 1) {
    parts.lightDial.rotation.z = -v.light * Math.PI * .83;
    parts.lampGlass.emissiveIntensity = v.light * 1.25;
    parts.light.intensity = v.light * 7.5;
    parts.slide.visible = stage >= 2;
    parts.carrier.position.set(-v.centre * .25, 0, -v.centre * .12);
    parts.slide.position.x = .18 + v.slide;
    parts.slide.position.y = .056 + (stage === 2 ? Math.sin(t * Math.PI) * .07 : 0);
    parts.clamp.rotation.z = stage === 2 ? Math.sin(t * Math.PI) * -.23 : 0;
    parts.turret.rotation.y = v.turret;
    parts.stage.position.y = 1.69 + v.focus * .135;
    parts.focusDial.rotation.z = -v.focus * TAU * .88;
    renderer.render(scene, camera);
  }

  let stage = initialStage;
  function fit() {
    const width = Math.max(1, canvas.clientWidth), height = Math.max(1, canvas.clientHeight);
    const aspect = width / height;
    const halfHeight = Math.max(2.34, 1.95 / aspect);
    camera.top = halfHeight; camera.bottom = -halfHeight;
    camera.left = -halfHeight * aspect; camera.right = halfHeight * aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    update(values, stage);
  }
  const resize = new ResizeObserver(fit);
  resize.observe(canvas);
  fit();

  function go(next) {
    cancelAnimationFrame(frame);
    const from = { ...values }, target = setupStates[next];
    stage = next;
    if (reducedMotion) {
      values = { ...target };
      update(values, stage);
      return;
    }
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, Math.max(0, (now - start) / 1120));
      const smooth = t * t * (3 - 2 * t);
      for (const key of Object.keys(target)) values[key] = from[key] + (target[key] - from[key]) * smooth;
      update(values, stage, t);
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }

  function dispose() {
    cancelAnimationFrame(frame);
    resize.disconnect();
    const materials = new Set();
    scene.traverse(object => {
      object.geometry?.dispose();
      if (object.material) materials.add(object.material);
    });
    materials.forEach(material => material.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
  }

  return { go, dispose };
}
