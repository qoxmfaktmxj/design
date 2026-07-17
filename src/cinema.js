const TAU = Math.PI * 2;

function rgba(color, alpha) {
  const value = typeof color === 'number' ? color : Number.parseInt(color.slice(1), 16);
  return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`;
}

function drawNocturne(context, state) {
  const { width, height, time, pointer, colors, energy } = state;
  const centerX = width * (0.52 + pointer.x * 0.04);
  const centerY = height * (0.48 - pointer.y * 0.03);
  const radius = Math.min(width, height) * 0.28;
  context.save();
  context.translate(centerX, centerY);
  context.globalCompositeOperation = 'screen';
  for (let index = 0; index < 18; index += 1) {
    const angle = (index / 18) * TAU + time * 0.025;
    const bloom = 0.82 + Math.sin(time * 0.7 + index * 0.54) * 0.12 + energy * 0.1;
    context.save();
    context.rotate(angle);
    context.translate(radius * 0.54, 0);
    context.fillStyle = index % 3 === 0 ? rgba(colors.b, 0.2) : rgba(colors.a, 0.18);
    context.beginPath();
    context.ellipse(radius * 0.28, 0, radius * 0.58 * bloom, radius * 0.12, 0, 0, TAU);
    context.fill();
    context.restore();
  }
  context.fillStyle = rgba(colors.particle, 0.52);
  context.beginPath();
  context.arc(0, 0, radius * 0.1, 0, TAU);
  context.fill();
  context.restore();

  for (let index = 0; index < 54; index += 1) {
    const drift = time * (0.03 + (index % 5) * 0.006);
    const x = ((index * 83.7 + drift * 90) % (width + 60)) - 30;
    const y = (index * 47.3 + Math.sin(drift + index) * 38) % height;
    context.fillStyle = rgba(colors.particle, 0.14 + (index % 4) * 0.035);
    context.beginPath();
    context.arc(x, y, 1 + (index % 3), 0, TAU);
    context.fill();
  }
}

function drawChroma(context, state) {
  const { width, height, time, pointer, colors, energy } = state;
  const blocks = 11;
  context.save();
  context.globalCompositeOperation = 'multiply';
  for (let index = 0; index < blocks; index += 1) {
    const phase = time * (0.18 + (index % 3) * 0.04) + index * 1.7;
    const baseX = width * (0.08 + ((index * 0.127) % 0.82));
    const baseY = height * (0.12 + ((index * 0.213) % 0.74));
    const size = Math.min(width, height) * (0.16 + (index % 4) * 0.035);
    context.save();
    context.translate(baseX + pointer.x * 22 * (index % 2 ? 1 : -1), baseY + pointer.y * 14);
    context.rotate(Math.sin(phase) * 0.32 + index * 0.18);
    context.fillStyle = rgba([colors.a, colors.b, colors.particle][index % 3], 0.25 + energy * 0.16);
    context.fillRect(-size * 0.5, -size * 0.14, size, size * (0.28 + (index % 3) * 0.12));
    context.restore();
  }
  context.restore();

  context.lineWidth = 1;
  for (let index = 0; index < 9; index += 1) {
    const offset = ((time * 32 + index * width * 0.17) % (width * 1.3)) - width * 0.15;
    context.strokeStyle = rgba(index % 2 ? colors.a : colors.b, 0.34);
    context.beginPath();
    context.moveTo(offset, 0);
    context.lineTo(offset - width * 0.2, height);
    context.stroke();
  }
}

function drawTidal(context, state) {
  const { width, height, time, pointer, colors, energy } = state;
  context.save();
  context.translate(0, pointer.y * -12);
  for (let band = 0; band < 13; band += 1) {
    const y = height * (band / 12);
    const amplitude = height * (0.018 + band * 0.0017 + energy * 0.02);
    context.strokeStyle = rgba(band % 3 === 0 ? colors.b : colors.a, 0.11 + band * 0.008);
    context.lineWidth = 1 + (band % 4) * 0.35;
    context.beginPath();
    for (let x = -20; x <= width + 20; x += 16) {
      const wave = Math.sin(x * 0.012 + time * 0.46 + band * 0.62) * amplitude;
      const pressure = Math.sin(x * 0.005 - time * 0.19) * amplitude * 0.55;
      if (x === -20) context.moveTo(x, y + wave + pressure);
      else context.lineTo(x, y + wave + pressure);
    }
    context.stroke();
  }
  context.restore();

  for (let index = 0; index < 34; index += 1) {
    const rise = (time * (14 + index % 6) + index * 71) % (height + 100);
    const x = ((index * 127) % width) + Math.sin(time * 0.3 + index) * 22 + pointer.x * 8;
    const y = height + 50 - rise;
    const radius = 2 + (index % 6) * 2.4;
    context.strokeStyle = rgba(colors.particle, 0.12 + (index % 4) * 0.04);
    context.beginPath();
    context.arc(x, y, radius, 0, TAU);
    context.stroke();
  }
}

function drawSolar(context, state) {
  const { width, height, time, pointer, colors, energy } = state;
  const centerX = width * (0.62 + pointer.x * 0.025);
  const centerY = height * 0.42;
  const sun = Math.min(width, height) * (0.19 + energy * 0.03);
  context.fillStyle = rgba(colors.b, 0.28);
  context.beginPath();
  context.arc(centerX, centerY, sun, 0, TAU);
  context.fill();

  context.save();
  context.translate(centerX, centerY);
  context.rotate(time * 0.035);
  for (let index = 0; index < 14; index += 1) {
    const angle = (index / 14) * TAU;
    context.save();
    context.rotate(angle);
    context.fillStyle = rgba(index % 4 === 0 ? colors.a : colors.particle, 0.09 + (index % 3) * 0.025);
    context.beginPath();
    context.moveTo(sun * 0.78, -sun * 0.05);
    context.lineTo(width * 0.72, -height * (0.02 + (index % 3) * 0.016));
    context.lineTo(width * 0.72, height * (0.02 + (index % 2) * 0.012));
    context.closePath();
    context.fill();
    context.restore();
  }
  context.restore();

  context.strokeStyle = rgba(colors.a, 0.42);
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(0, height * 0.72);
  context.lineTo(width, height * (0.61 + Math.sin(time * 0.12) * 0.015));
  context.stroke();
}

function drawVelvet(context, state) {
  const { width, height, time, pointer, colors, energy } = state;
  context.save();
  context.lineCap = 'round';
  context.globalCompositeOperation = 'screen';
  for (let index = 0; index < 9; index += 1) {
    const y = height * (0.08 + index * 0.105);
    const wave = Math.sin(time * 0.28 + index * 0.72);
    context.strokeStyle = rgba(index % 2 ? colors.a : colors.b, 0.11 + index * 0.012);
    context.lineWidth = height * (0.055 + (index % 3) * 0.014 + energy * 0.025);
    context.beginPath();
    context.moveTo(-width * 0.08, y);
    context.bezierCurveTo(
      width * 0.24,
      y + height * (0.22 * wave + pointer.y * 0.03),
      width * 0.7,
      y - height * (0.2 * wave - pointer.x * 0.02),
      width * 1.08,
      y + height * 0.04 * wave
    );
    context.stroke();
  }
  context.restore();
}

function drawHollow(context, state) {
  const { width, height, time, pointer, energy, ghost } = state;
  context.fillStyle = 'rgba(250, 250, 247, 0.92)';
  context.fillRect(0, 0, width, height);

  ghost.x += (pointer.x - ghost.x) * 0.018;
  ghost.y += (pointer.y - ghost.y) * 0.018;
  const centerX = width * (0.5 + ghost.x * 0.055);
  const centerY = height * (0.46 - ghost.y * 0.04);
  for (let index = 0; index < 12; index += 1) {
    const scale = 1 - index * 0.068;
    const frameWidth = width * 0.72 * scale;
    const frameHeight = height * 0.66 * scale;
    const jitter = Math.sin(time * 0.22 + index * 2.4) * (1.5 + energy * 4);
    context.strokeStyle = `rgba(10, 12, 13, ${0.08 + index * 0.013})`;
    context.lineWidth = index % 4 === 0 ? 2 : 1;
    context.strokeRect(centerX - frameWidth * 0.5 + jitter, centerY - frameHeight * 0.5, frameWidth, frameHeight);
  }

  const blink = Math.sin(time * 0.63) > 0.985 ? 0.72 : 0.9;
  context.fillStyle = `rgba(5, 6, 7, ${blink})`;
  context.fillRect(
    centerX + ghost.x * width * 0.12 - width * 0.018,
    centerY - height * 0.14,
    width * (0.036 + energy * 0.015),
    height * 0.28
  );

  const tear = ((time * 29) % (height + 100)) - 50;
  context.fillStyle = 'rgba(12, 14, 15, 0.16)';
  context.fillRect(0, tear, width, 1 + energy * 4);
}

function drawCybernetic(context, state) {
  const { width, height, time, pointer, colors, energy } = state;
  const cell = Math.max(42, Math.min(width, height) * 0.07);
  context.strokeStyle = rgba(colors.particle, 0.13);
  context.lineWidth = 1;
  for (let x = (time * 7) % cell; x < width; x += cell) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }
  for (let y = 0; y < height; y += cell) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }

  const nodes = 18;
  const positions = [];
  for (let index = 0; index < nodes; index += 1) {
    positions.push({
      x: width * (0.08 + ((index * 0.173) % 0.84)) + Math.sin(time * 0.19 + index) * 10,
      y: height * (0.1 + ((index * 0.287) % 0.8)) + Math.cos(time * 0.23 + index) * 8
    });
  }
  context.strokeStyle = rgba(colors.a, 0.2 + energy * 0.18);
  positions.forEach((node, index) => {
    const next = positions[(index * 5 + 3) % nodes];
    context.beginPath();
    context.moveTo(node.x, node.y);
    context.lineTo(next.x, next.y);
    context.stroke();
  });
  positions.forEach((node, index) => {
    context.fillStyle = rgba(index % 4 === 0 ? colors.b : colors.a, 0.48);
    context.beginPath();
    context.arc(node.x + pointer.x * 5, node.y - pointer.y * 5, 2 + (index % 3), 0, TAU);
    context.fill();
  });

  const scan = (time * 68) % height;
  context.fillStyle = rgba(colors.a, 0.5);
  context.fillRect(0, scan, width, 1 + energy * 5);
}

const drawers = {
  nocturne: drawNocturne,
  chroma: drawChroma,
  tidal: drawTidal,
  solar: drawSolar,
  velvet: drawVelvet,
  horror: drawHollow,
  cybernetic: drawCybernetic
};

export function createCinema(canvas, initialWorld) {
  const context = canvas.getContext('2d', { alpha: true, desynchronized: true });
  const state = {
    width: 1,
    height: 1,
    time: 0,
    pointer: { x: 0, y: 0 },
    colors: initialWorld.shader,
    energy: 0,
    ghost: { x: 0, y: 0 }
  };
  let worldId = initialWorld.id;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const density = Math.min(window.devicePixelRatio, 1.5);
    state.width = Math.max(1, rect.width);
    state.height = Math.max(1, rect.height);
    canvas.width = Math.round(state.width * density);
    canvas.height = Math.round(state.height * density);
    context.setTransform(density, 0, 0, density, 0, 0);
    context.clearRect(0, 0, state.width, state.height);
    drawers[worldId](context, state);
  }

  function setWorld(world) {
    worldId = world.id;
    state.colors = world.shader;
    state.ghost.x = 0;
    state.ghost.y = 0;
  }

  function render(time, pointer, energy) {
    state.time = time;
    state.pointer = pointer;
    state.energy = energy;
    context.clearRect(0, 0, state.width, state.height);
    drawers[worldId](context, state);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  return { setWorld, render, resize };
}
