const WIDTH = 1672;
const HEIGHT = 941;
const baseURL = new URL('./images/microscope-photo.webp', import.meta.url);
const cleanURL = new URL('./images/microscope-clean.webp', import.meta.url);

const barrels = [
  { x: 486, y: 380, outline: [
    [459, 376], [479, 372], [507, 387], [520, 400], [506, 427], [489, 455],
    [477, 465], [463, 469], [449, 462], [436, 452], [431, 437], [442, 411]
  ] },
  { x: 559, y: 363, outline: [
    [523, 366], [545, 357], [575, 356], [595, 363], [601, 388], [605, 468],
    [602, 483], [589, 495], [568, 500], [549, 497], [532, 487], [529, 466]
  ] },
  { x: 641, y: 349, outline: [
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
  [[366, 503], [394, 500], [409, 505], [408, 524], [449, 537], [497, 548], [497, 557], [474, 560], [443, 551], [382, 539], [369, 532]],
  [[604, 492], [626, 486], [651, 485], [658, 492], [657, 511], [693, 523], [740, 530], [740, 540], [718, 541], [686, 536], [638, 521], [603, 514]]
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

function paddedOutline(outline, padding) {
  const centre = outline.reduce(([x, y], [px, py]) => [x + px, y + py], [0, 0])
    .map(sum => sum / outline.length);
  return outline.map(([x, y]) => {
    const dx = x - centre[0], dy = y - centre[1];
    const distance = Math.hypot(dx, dy) || 1;
    return [x + padding * dx / distance, y + padding * dy / distance];
  });
}

const barrelClearance = barrels.map(barrel => paddedOutline(barrel.outline, 8));
const stageClearance = paddedOutline(stageOutline, 13);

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
  ctx.save();
  ctx.translate((1 - amount) * 157 + (1 - centre) * 51, (1 - amount) * 3);
  ctx.globalAlpha = Math.min(amount * 8, 1);

  shape(ctx, [[425, 543], [562, 526], [643, 545], [501, 566]]);
  ctx.shadowColor = '#101a16a6';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  const glass = ctx.createLinearGradient(439, 535, 491, 569);
  glass.addColorStop(0, '#c2eadcb0');
  glass.addColorStop(.45, '#a3cfb851');
  glass.addColorStop(1, '#eaffebe2');
  ctx.fillStyle = glass;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#d1f6e1d9';
  ctx.stroke();

  shape(ctx, [[501, 565], [643, 545], [642, 552], [501, 571], [425, 549], [425, 543]]);
  ctx.fillStyle = '#78ae9cb0';
  ctx.fill();

  ctx.save();
  ctx.translate(566, 545);
  ctx.rotate(-.08);
  const specimen = ctx.createRadialGradient(0, 0, 2, 0, 0, 23);
  specimen.addColorStop(0, '#d58aabaf');
  specimen.addColorStop(1, '#ba749905');
  ctx.scale(1, .3);
  ctx.fillStyle = specimen;
  ctx.fillRect(-24, -23, 48, 46);
  ctx.restore();

  shape(ctx, [[536, 541], [571, 536], [595, 544], [558, 550]]);
  ctx.fillStyle = '#edf9e738';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#ecfff07a';
  ctx.stroke();
  ctx.restore();
}

function drawTurret(ctx, photo, clean, progress) {
  if (!progress) return;
  for (const outline of barrelClearance) cutout(ctx, clean, outline);

  const phase = progress * Math.PI * 2 / 3;
  const positions = barrels.map((barrel, i) => {
    const start = ([Math.PI * 2 / 3, 0, -Math.PI * 2 / 3])[i];
    const theta = start + phase;
    const depth = Math.cos(theta);
    const shiftX = -89 * (Math.sin(theta) - Math.sin(start));
    const shiftY = (depth - Math.cos(start)) * 13 + shiftX * -.12;
    const tilt = .58 * (Math.sin(theta) - Math.sin(start));
    return { barrel, depth, shiftX, shiftY, tilt };
  }).sort((a, b) => a.depth - b.depth);

  for (const { barrel, depth, shiftX, shiftY, tilt } of positions) {
    ctx.save();
    ctx.translate(barrel.x + shiftX, barrel.y + shiftY);
    const scale = 1 - Math.max(0, -.5 - depth) * .58;
    ctx.scale(scale, scale);
    ctx.rotate(tilt);
    ctx.translate(-barrel.x, -barrel.y);
    cutout(ctx, photo, barrel.outline);
    ctx.restore();
  }

  // The near rim of the photographed nosepiece covers the moving barrel mounts.
  cutout(ctx, photo, [[453, 345], [466, 327], [504, 310], [572, 297], [652, 294], [679, 301], [685, 329], [665, 342], [620, 351], [573, 361], [523, 371], [473, 384], [455, 383]]);
}

export async function mountScope(canvas, initialStage, reducedMotion) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw Error('Canvas 2D недоступен');
  const [photo, clean] = await pictures();
  if (!canvas.isConnected) return null;
  let frame = 0;
  let values = { ...settings[initialStage] };

  function paint() {
    ctx.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0);
    ctx.drawImage(photo, 0, 0, WIDTH, HEIGHT);
    const lift = -17 * values.focus;
    if (lift) {
      cutout(ctx, clean, stageClearance);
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
    drawTurret(ctx, photo, clean, values.turret);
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
