const WIDTH = 1672;
const HEIGHT = 941;
const baseURL = new URL('./images/microscope-photo.webp', import.meta.url);
const cleanURL = new URL('./images/microscope-clean.webp', import.meta.url);

const barrels = [
  { x: 490, y: 382, angle: .46, radius: 24, outline: [
    [459, 376], [479, 372], [507, 387], [520, 400], [506, 427], [489, 455],
    [477, 465], [463, 469], [449, 462], [436, 452], [431, 437], [442, 411]
  ] },
  { x: 560, y: 363, angle: -.07, radius: 35, outline: [
    [523, 366], [545, 357], [575, 356], [595, 363], [601, 388], [605, 468],
    [602, 483], [589, 495], [568, 500], [549, 497], [532, 487], [529, 466]
  ] },
  { x: 638, y: 352, angle: -.51, radius: 29, outline: [
    [604, 355], [628, 343], [650, 337], [668, 342], [684, 365], [710, 402],
    [719, 418], [721, 438], [706, 456], [682, 469], [667, 468], [653, 455],
    [639, 434], [624, 408]
  ] }
];

const stageOutline = [
  [302, 542], [342, 531], [370, 525], [372, 505], [387, 501], [406, 504],
  [409, 520], [594, 507], [621, 506], [621, 490], [634, 485], [653, 489],
  [655, 511], [742, 525], [819, 543], [823, 552], [821, 591], [698, 607],
  [698, 624], [643, 630], [640, 642], [617, 649], [561, 654], [510, 651],
  [472, 644], [468, 632], [426, 625], [427, 619], [362, 610], [305, 591]
];
const clips = [
  [[385, 525], [398, 525], [414, 529], [444, 540], [481, 548], [493, 549], [497, 551], [494, 555], [481, 556], [444, 550], [410, 539], [390, 533]],
  [[638, 506], [651, 508], [668, 513], [690, 521], [718, 528], [734, 531], [739, 534], [735, 537], [719, 536], [692, 530], [669, 523], [642, 516]]
];
const turretClearance = [
  [442, 351], [671, 324], [732, 411], [732, 472], [619, 481],
  [607, 505], [527, 506], [515, 468], [433, 480], [412, 444]
];
const settings = [
  { lamp: 0, slide: 0, turret: 0, centre: 0, focus: 0 },
  { lamp: 1, slide: 0, turret: 0, centre: 0, focus: 0 },
  { lamp: 1, slide: 1, turret: 0, centre: 0, focus: 0 },
  { lamp: 1, slide: 1, turret: 1, centre: 0, focus: 0 },
  { lamp: 1, slide: 1, turret: 1, centre: 1, focus: 0 },
  { lamp: 1, slide: 1, turret: 1, centre: 1, focus: 1 }
];

export const motionDuration = 1100;

async function loadPicture(url) {
  const img = new Image();
  img.src = url.href;
  await img.decode();
  return img;
}

let textures;
function pictures() {
  textures ||= Promise.all([loadPicture(baseURL), loadPicture(cleanURL)]).catch(error => {
    textures = undefined;
    throw error;
  });
  return textures;
}

function shape(ctx, outline) {
  ctx.beginPath();
  outline.forEach(([x, y], i) => { if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
  ctx.closePath();
}

function cutout(ctx, image, outline) {
  ctx.save();
  shape(ctx, outline);
  ctx.clip();
  ctx.drawImage(image, 0, 0, WIDTH, HEIGHT);
  ctx.restore();
}

function blendBackground(image, outline, feather) {
  const xs = outline.map(([x]) => x);
  const ys = outline.map(([, y]) => y);
  const padding = feather * 3;
  const x = Math.floor(Math.min(...xs) - padding);
  const y = Math.floor(Math.min(...ys) - padding);
  const layer = document.createElement('canvas');
  layer.width = Math.ceil(Math.max(...xs) + padding - x);
  layer.height = Math.ceil(Math.max(...ys) + padding - y);
  const mask = layer.getContext('2d');
  mask.filter = `blur(${feather}px)`;
  shape(mask, outline.map(([px, py]) => [px - x, py - y]));
  mask.lineWidth = feather * 4;
  mask.lineJoin = 'round';
  mask.stroke();
  mask.fill();
  mask.filter = 'none';
  mask.globalCompositeOperation = 'source-in';
  mask.drawImage(image, x, y, layer.width, layer.height, 0, 0, layer.width, layer.height);
  return { layer, x, y };
}

function turnKnob(ctx, photo, x, y, rx, ry, angle) {
  if (!angle) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.clip();
  ctx.rotate(angle);
  ctx.scale(1, rx / ry);
  ctx.drawImage(photo, -x, -y, WIDTH, HEIGHT);
  ctx.restore();
}

function lampGlow(ctx, amount) {
  if (!amount) return;
  ctx.save();
  ctx.translate(559, 697);
  ctx.scale(1, .185);
  ctx.globalAlpha = amount;
  const light = ctx.createRadialGradient(0, 0, 8, 0, 0, 105);
  light.addColorStop(0, '#fffce7');
  light.addColorStop(.66, '#fff3c1');
  light.addColorStop(.9, '#eab66e');
  light.addColorStop(1, '#eaae5800');
  ctx.fillStyle = light;
  ctx.fillRect(-105, -105, 210, 210);
  ctx.restore();
}

function drawSlide(ctx, amount, centre) {
  if (!amount) return;
  const offset = (1 - amount) * 112 + (1 - centre) * 38;
  ctx.save();
  ctx.translate(offset, -offset * .08);
  ctx.globalAlpha = Math.min(amount * 7, 1);

  shape(ctx, [[479, 540], [600, 528], [643, 544], [521, 558]]);
  ctx.shadowColor = '#101a1670';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 2;
  const glass = ctx.createLinearGradient(497, 533, 518, 563);
  glass.addColorStop(0, '#d3f0e57c');
  glass.addColorStop(.52, '#a7cfb828');
  glass.addColorStop(1, '#d8f6e5ad');
  ctx.fillStyle = glass;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 1.65;
  ctx.strokeStyle = '#d7eee3b0';
  ctx.stroke();

  shape(ctx, [[479, 540], [521, 558], [643, 544], [642, 547], [521, 561], [479, 543]]);
  ctx.fillStyle = '#83b39c9e';
  ctx.fill();

  ctx.save();
  ctx.translate(562, 542);
  ctx.rotate(-.08);
  ctx.scale(1, .32);
  const specimen = ctx.createRadialGradient(0, 0, 3, 0, 0, 18);
  specimen.addColorStop(0, '#ce91aca1');
  specimen.addColorStop(1, '#ba749900');
  ctx.fillStyle = specimen;
  ctx.fillRect(-18, -18, 36, 36);
  ctx.restore();

  shape(ctx, [[539, 540], [570, 536], [586, 542], [555, 547]]);
  ctx.fillStyle = '#fafff828';
  ctx.fill();
  ctx.lineWidth = .9;
  ctx.strokeStyle = '#effff480';
  ctx.stroke();
  ctx.restore();
}

function photographBarrels(photo, clean) {
  return barrels.map(barrel => {
    const xs = barrel.outline.map(([x]) => x);
    const ys = barrel.outline.map(([, y]) => y);
    const x = Math.min(...xs), y = Math.min(...ys);
    const width = Math.max(...xs) - x, height = Math.max(...ys) - y;
    const sprite = document.createElement('canvas');
    sprite.width = width;
    sprite.height = height;
    const layer = sprite.getContext('2d', { willReadFrequently: true });
    layer.drawImage(clean, x, y, width, height, 0, 0, width, height);
    const background = layer.getImageData(0, 0, width, height).data;
    layer.clearRect(0, 0, width, height);

    shape(layer, barrel.outline.map(([px, py]) => [px - x, py - y]));
    layer.save();
    layer.clip();
    layer.drawImage(photo, x, y, width, height, 0, 0, width, height);
    layer.restore();
    const foreground = layer.getImageData(0, 0, width, height);
    const data = foreground.data;
    for (let i = 0; i < data.length; i += 4) {
      if (!data[i + 3]) continue;
      const difference = Math.max(
        Math.abs(data[i] - background[i]),
        Math.abs(data[i + 1] - background[i + 1]),
        Math.abs(data[i + 2] - background[i + 2])
      );
      data[i + 3] *= Math.min(1, Math.max(0, (difference - 19) / 18));
    }
    layer.putImageData(foreground, 0, 0);
    return { ...barrel, sprite, offsetX: x - barrel.x, offsetY: y - barrel.y };
  });
}

function drawObjective(ctx, barrel, x, y, angle, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.rotate(angle);

  // The threaded collar and its barrel share the same mounting point.
  const metal = ctx.createLinearGradient(-barrel.radius, 0, barrel.radius, 0);
  metal.addColorStop(0, '#4e3b2b');
  metal.addColorStop(.24, '#a78d72');
  metal.addColorStop(.47, '#c5b39a');
  metal.addColorStop(.73, '#7b634a');
  metal.addColorStop(1, '#493929');
  ctx.beginPath();
  ctx.ellipse(0, 0, barrel.radius, 11, 0, 0, 2 * Math.PI);
  ctx.fillStyle = metal;
  ctx.fill();
  ctx.rotate(-barrel.angle);
  ctx.drawImage(barrel.sprite, barrel.offsetX, barrel.offsetY);
  ctx.restore();
}

function createTurretFrames(background, lenses) {
  const x = 393, y = 300, width = 363, height = 220;
  const frames = new Map();
  const steps = 48;

  return function drawTurret(ctx, progress) {
    if (!progress) return;
    const index = Math.max(1, Math.round(progress * steps));
    let frame = frames.get(index);
    if (!frame) {
      frame = document.createElement('canvas');
      frame.width = width;
      frame.height = height;
      const layer = frame.getContext('2d');
      layer.translate(-x, -y);
      layer.drawImage(background.layer, background.x, background.y);

      const phase = index / steps * 2 * Math.PI / 3;
      const positions = lenses.map((barrel, i) => {
        const theta = (i - 1) * 2 * Math.PI / 3 + phase;
        const depth = Math.cos(theta);
        const horizontal = Math.sin(theta);
        const mountX = 561 + 85 * horizontal + 2 * (1 - depth);
        const mountY = 360 - .205 * (mountX - 561) + 2.6 * (1 - depth);
        return { barrel, depth, mountX, mountY, angle: -.56 * horizontal - .035 };
      }).sort((a, b) => a.depth - b.depth);

      for (const { barrel, depth, mountX, mountY, angle } of positions) {
        const scale = 1 - .24 * Math.max(0, -.5 - depth) / .5;
        drawObjective(layer, barrel, mountX, mountY, angle, scale);
      }
      frames.set(index, frame);
    }
    ctx.save();
    ctx.globalAlpha = Math.min(1, progress * 10);
    ctx.drawImage(frame, x, y);
    ctx.restore();
  };
}

export async function mountScope(canvas, initialStage, reducedMotion) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw Error('Canvas 2D недоступен');
  const [photo, clean] = await pictures();
  if (!canvas.isConnected) return null;
  const lenses = photographBarrels(photo, clean);
  const drawTurret = createTurretFrames(blendBackground(clean, turretClearance, 5), lenses);
  const stageBackground = blendBackground(clean, stageOutline, 6);
  let frame = 0;
  let values = { ...settings[initialStage] };

  function paint() {
    ctx.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0);
    ctx.drawImage(photo, 0, 0, WIDTH, HEIGHT);
    const lift = -17 * values.focus;
    if (lift) {
      ctx.drawImage(stageBackground.layer, stageBackground.x, stageBackground.y);
      ctx.save();
      ctx.translate(0, lift);
      cutout(ctx, photo, stageOutline);
      ctx.restore();
    }

    if (values.slide) {
      ctx.save();
      ctx.translate(0, lift);
      drawSlide(ctx, values.slide, values.centre);
      for (const clip of clips) cutout(ctx, photo, clip);
      ctx.restore();
    }
    drawTurret(ctx, values.turret);
    turnKnob(ctx, photo, 230, 809, 34, 43, values.lamp * 2.3);
    turnKnob(ctx, photo, 184, 604, 48, 62, values.focus * 4.65);
    lampGlow(ctx, values.lamp);
  }

  function fit() {
    const width = Math.min(1440, Math.max(1, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2))));
    canvas.width = width;
    canvas.height = Math.max(1, Math.round(width * HEIGHT / WIDTH));
    paint();
  }

  const size = new ResizeObserver(fit);
  size.observe(canvas);
  fit();

  function go(stage) {
    cancelAnimationFrame(frame);
    const target = settings[stage];
    if (reducedMotion) {
      values = { ...target };
      paint();
      return;
    }
    const from = { ...values };
    const start = performance.now();
    function draw(now) {
      const t = Math.min(1, Math.max(0, (now - start) / motionDuration));
      const smooth = t * t * (3 - 2 * t);
      for (const key of Object.keys(target)) values[key] = from[key] + (target[key] - from[key]) * smooth;
      paint();
      if (t < 1) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
  }

  return { go, dispose() { cancelAnimationFrame(frame); size.disconnect(); } };
}
