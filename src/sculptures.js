import * as THREE from 'three';

function physical(color, opacity = 1, options = {}) {
  const material = new THREE.MeshPhysicalMaterial({
    color,
    metalness: 0.25,
    roughness: 0.28,
    clearcoat: 0.7,
    clearcoatRoughness: 0.18,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.DoubleSide,
    ...options
  });
  material.userData.baseOpacity = opacity;
  return material;
}

function basic(color, opacity = 1, options = {}) {
  const material = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    ...options
  });
  material.userData.baseOpacity = opacity;
  return material;
}

function addEdges(mesh, color, opacity = 0.45) {
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(mesh.geometry, 18),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false })
  );
  edges.material.userData.baseOpacity = opacity;
  edges.scale.setScalar(1.006);
  mesh.add(edges);
  return edges;
}

function beamBetween(start, end, radius, material) {
  const direction = end.clone().sub(start);
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, direction.length(), 8, 1, true),
    material
  );
  beam.position.copy(start).add(end).multiplyScalar(0.5);
  beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  return beam;
}

function makeNocturne(colors) {
  const group = new THREE.Group();
  const petalMaterial = physical(colors.a, 0.68, {
    metalness: 0.05,
    roughness: 0.22,
    transmission: 0.44,
    thickness: 0.9,
    iridescence: 0.65,
    iridescenceIOR: 1.42
  });
  const coreMaterial = physical(colors.b, 0.96, { metalness: 0.7, roughness: 0.17 });
  const nodeMaterial = physical(colors.particle, 0.82, { metalness: 0.42, roughness: 0.2 });
  const petals = [];

  for (let index = 0; index < 8; index += 1) {
    const angle = (index / 8) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.68, 30, 20), petalMaterial);
    petal.scale.set(0.38, 1.42, 0.16);
    petal.position.set(Math.cos(angle) * 0.72, Math.sin(angle) * 0.72, Math.sin(angle * 2) * 0.12);
    petal.rotation.z = angle - Math.PI / 2;
    petal.rotation.y = Math.sin(angle) * 0.34;
    petal.userData.phase = index * 0.62;
    petals.push(petal);
    group.add(petal);
  }

  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 2), coreMaterial);
  group.add(core);

  const nodes = [];
  for (let index = 0; index < 11; index += 1) {
    const angle = (index / 11) * Math.PI * 2;
    const node = new THREE.Mesh(new THREE.SphereGeometry(0.055 + (index % 3) * 0.016, 12, 8), nodeMaterial);
    node.position.set(Math.cos(angle) * 2.05, Math.sin(angle) * 1.1, Math.sin(angle * 3) * 0.52);
    nodes.push(node);
    group.add(node);
  }

  group.userData.update = (time, pointer, energy) => {
    petals.forEach((petal) => {
      const bloom = 1 + Math.sin(time * 0.72 + petal.userData.phase) * 0.055 + energy * 0.05;
      petal.scale.x = 0.38 * bloom;
      petal.scale.y = 1.42 * bloom;
    });
    core.rotation.set(time * 0.12, time * 0.18, time * 0.08);
    nodes.forEach((node, index) => { node.position.z += Math.sin(time * 0.5 + index) * 0.0008; });
  };
  return group;
}

function makeChroma(colors) {
  const group = new THREE.Group();
  const red = physical(colors.a, 0.94, { metalness: 0.22, roughness: 0.2, clearcoat: 1 });
  const blue = physical(colors.b, 0.9, { metalness: 0.5, roughness: 0.16, clearcoat: 1 });
  const yellow = physical(colors.particle, 0.96, { metalness: 0.08, roughness: 0.24 });
  const shards = [];
  const geometry = new THREE.TetrahedronGeometry(1, 1);

  for (let index = 0; index < 7; index += 1) {
    const angle = (index / 7) * Math.PI * 2;
    const shard = new THREE.Mesh(geometry, [red, blue, yellow][index % 3]);
    const radius = index === 0 ? 0 : 0.92 + (index % 2) * 0.38;
    shard.position.set(Math.cos(angle) * radius, Math.sin(angle * 1.7) * 0.58, Math.sin(angle) * radius * 0.48);
    shard.scale.set(0.62 + (index % 3) * 0.18, 1.05 - (index % 2) * 0.2, 0.46 + (index % 2) * 0.18);
    shard.rotation.set(angle * 0.34, angle, -angle * 0.22);
    shard.userData.base = shard.position.clone();
    shard.userData.phase = index * 0.83;
    shards.push(shard);
    group.add(shard);
    addEdges(shard, index % 2 ? colors.a : colors.b, 0.34);
  }

  group.userData.update = (time, pointer, energy) => {
    shards.forEach((shard) => {
      const phase = time * 0.38 + shard.userData.phase;
      shard.position.y = shard.userData.base.y + Math.sin(phase) * (0.08 + energy * 0.09);
      shard.rotation.x += 0.0015;
      shard.rotation.z -= 0.001;
    });
  };
  return group;
}

function makeTidal(colors) {
  const group = new THREE.Group();
  const membrane = physical(colors.a, 0.48, {
    metalness: 0,
    roughness: 0.08,
    transmission: 0.72,
    thickness: 1.3,
    ior: 1.18,
    iridescence: 0.8
  });
  const glow = physical(colors.b, 0.72, { metalness: 0.05, roughness: 0.1, transmission: 0.4 });
  const thread = physical(colors.particle, 0.6, { metalness: 0, roughness: 0.35, emissive: colors.particle, emissiveIntensity: 0.35 });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.28, 48, 28, 0, Math.PI * 2, 0, Math.PI * 0.58), membrane);
  dome.scale.y = 0.82;
  dome.position.y = 0.45;
  group.add(dome);

  const inner = new THREE.Mesh(new THREE.SphereGeometry(0.66, 28, 18), glow);
  inner.scale.set(1.15, 0.72, 1.15);
  inner.position.y = 0.36;
  group.add(inner);

  const tendrils = [];
  for (let index = 0; index < 9; index += 1) {
    const angle = (index / 9) * Math.PI * 2;
    const radius = 0.18 + (index % 3) * 0.28;
    const points = [];
    for (let step = 0; step < 6; step += 1) {
      points.push(new THREE.Vector3(
        Math.cos(angle) * radius + Math.sin(step * 1.1 + index) * 0.09,
        0.1 - step * (0.34 + (index % 2) * 0.035),
        Math.sin(angle) * radius + Math.cos(step * 0.9 + index) * 0.1
      ));
    }
    const curve = new THREE.CatmullRomCurve3(points);
    const tendril = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.012 + (index % 3) * 0.006, 6, false), thread);
    tendril.userData.phase = index * 0.76;
    tendrils.push(tendril);
    group.add(tendril);
  }

  group.userData.update = (time, pointer, energy) => {
    dome.scale.y = 0.82 + Math.sin(time * 0.62) * 0.035;
    inner.scale.setScalar(1 + Math.sin(time * 0.9) * 0.04 + energy * 0.04);
    inner.scale.y *= 0.72;
    tendrils.forEach((tendril) => { tendril.rotation.y = Math.sin(time * 0.25 + tendril.userData.phase) * 0.06; });
  };
  return group;
}

function makeSolar(colors) {
  const group = new THREE.Group();
  const relicMaterial = physical(colors.b, 1, { metalness: 0.86, roughness: 0.2, clearcoat: 1 });
  const blueMaterial = physical(colors.a, 0.8, { metalness: 0.58, roughness: 0.18 });
  const lightMaterial = physical(colors.particle, 0.92, { emissive: colors.particle, emissiveIntensity: 1.25, metalness: 0.12, roughness: 0.18 });
  const relic = new THREE.Mesh(new THREE.DodecahedronGeometry(1.16, 1), relicMaterial);
  relic.scale.set(0.92, 1.24, 0.72);
  group.add(relic);
  addEdges(relic, colors.a, 0.5);

  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 2), lightMaterial);
  group.add(core);

  const halos = [];
  [1.7, 2.05, 2.38].forEach((radius, index) => {
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.018 + index * 0.006, 8, 160),
      index === 1 ? blueMaterial : lightMaterial
    );
    halo.rotation.set(0.68 + index * 0.42, index * 0.55, index * 0.24);
    halos.push(halo);
    group.add(halo);
  });

  group.userData.update = (time, pointer, energy) => {
    relic.rotation.set(time * 0.09, time * 0.16, time * 0.055);
    core.rotation.set(-time * 0.22, time * 0.3, time * 0.14);
    core.scale.setScalar(1 + Math.sin(time * 1.2) * 0.08 + energy * 0.08);
    halos.forEach((halo, index) => {
      halo.rotation.z += 0.0007 * (index + 1);
      halo.rotation.x += 0.0003 * (3 - index);
    });
  };
  return group;
}

function makeVelvet(colors) {
  const group = new THREE.Group();
  const fabric = physical(colors.b, 0.92, {
    metalness: 0.04,
    roughness: 0.5,
    sheen: 1,
    sheenColor: new THREE.Color(colors.a),
    sheenRoughness: 0.22
  });
  const signal = physical(colors.a, 0.76, { metalness: 0.6, roughness: 0.16, emissive: colors.a, emissiveIntensity: 0.18 });
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.15, 0.28, 180, 22, 2, 3), fabric);
  knot.scale.set(1.15, 0.82, 1.05);
  group.add(knot);

  const loops = [];
  for (let index = 0; index < 3; index += 1) {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(1.55 + index * 0.26, 0.045, 8, 140), signal);
    loop.rotation.set(0.46 + index * 0.52, index * 0.72, index * 0.2);
    loops.push(loop);
    group.add(loop);
  }

  group.userData.update = (time, pointer, energy) => {
    knot.rotation.set(time * 0.12 + pointer.y * 0.1, -time * 0.16 + pointer.x * 0.14, Math.sin(time * 0.24) * 0.12);
    const breathe = 1 + Math.sin(time * 0.52) * 0.025 + energy * 0.035;
    knot.scale.set(1.15 * breathe, 0.82 / breathe, 1.05 * breathe);
    loops.forEach((loop, index) => { loop.rotation.z += 0.0006 * (index + 1); });
  };
  return group;
}

function makeHorror() {
  const group = new THREE.Group();
  const plaster = physical(0xf4f5f0, 0.96, { metalness: 0.08, roughness: 0.3, clearcoat: 0.45 });
  const graphite = basic(0x5b6060, 0.48);
  const absence = basic(0x080909, 0.94);
  const frames = [];

  for (let index = 0; index < 12; index += 1) {
    const frame = new THREE.Group();
    const depth = index / 11;
    const width = 3.3 - depth * 1.95;
    const height = 2.55 - depth * 1.5;
    const thickness = 0.065 - depth * 0.026;
    const pieces = [
      [thickness, height, thickness, -width / 2, 0],
      [thickness, height, thickness, width / 2, 0],
      [width, thickness, thickness, 0, height / 2],
      [width, thickness, thickness, 0, -height / 2]
    ];

    pieces.forEach(([x, y, z, px, py]) => {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(x, y, z), plaster);
      beam.position.set(px, py, 0);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(beam.geometry), graphite);
      beam.add(edges);
      frame.add(beam);
    });

    frame.position.z = -1.1 + index * 0.2;
    frame.userData.depth = depth;
    frame.userData.phase = index * 0.63;
    frames.push(frame);
    group.add(frame);
  }

  const remainder = new THREE.Mesh(new THREE.BoxGeometry(0.15, 2.2, 0.12), absence);
  remainder.position.set(0.34, -0.05, 1.32);
  remainder.renderOrder = 30;
  group.add(remainder);

  const witness = new THREE.Mesh(new THREE.CircleGeometry(0.06, 24), absence);
  witness.position.set(-0.64, 0.24, 1.45);
  witness.renderOrder = 31;
  group.add(witness);

  group.userData.update = (time, pointer, energy) => {
    frames.forEach((frame) => {
      const pulse = Math.sin(time * 0.32 + frame.userData.phase) * (0.012 + frame.userData.depth * 0.018);
      frame.scale.set(1 + pulse, 1 - pulse, 1);
      frame.position.z += ((-1.1 + frame.userData.depth * 2.2 + energy * frame.userData.depth * 0.34) - frame.position.z) * 0.04;
      frame.rotation.z = Math.sin(time * 0.17 + frame.userData.phase) * frame.userData.depth * 0.012;
    });
    remainder.position.x += (pointer.x * 0.82 - remainder.position.x) * 0.018;
    remainder.position.y += (pointer.y * 0.24 - remainder.position.y) * 0.012;
    remainder.scale.y = 1 + Math.sin(time * 0.24) * 0.08 + energy * 0.2;
    witness.position.x += (pointer.x * -0.38 - witness.position.x) * 0.008;
  };
  return group;
}

function makeCybernetic(colors) {
  const group = new THREE.Group();
  const chrome = physical(0xe8efed, 0.95, { metalness: 1, roughness: 0.09, clearcoat: 1 });
  const nerve = physical(colors.a, 0.92, { metalness: 0.32, roughness: 0.18, emissive: colors.a, emissiveIntensity: 0.72 });
  const signal = physical(colors.b, 0.9, { metalness: 0.44, roughness: 0.17, emissive: colors.b, emissiveIntensity: 0.42 });
  const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.42, 2), basic(colors.particle, 0.36, { wireframe: true }));
  shell.scale.set(1, 1.18, 0.78);
  group.add(shell);

  const points = [
    new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1.42, 0), new THREE.Vector3(0, -1.42, 0),
    new THREE.Vector3(1.24, 0.52, 0.28), new THREE.Vector3(-1.24, 0.52, -0.28),
    new THREE.Vector3(1.1, -0.72, -0.36), new THREE.Vector3(-1.1, -0.72, 0.36),
    new THREE.Vector3(0.62, 0.12, 1.02), new THREE.Vector3(-0.62, -0.12, -1.02)
  ];
  const nodes = points.map((point, index) => {
    const node = new THREE.Mesh(new THREE.SphereGeometry(index === 0 ? 0.32 : 0.13, 18, 12), index % 3 === 0 ? signal : chrome);
    node.position.copy(point);
    node.userData.phase = index * 0.72;
    group.add(node);
    if (index > 0) group.add(beamBetween(points[0], point, 0.018, index % 2 ? nerve : signal));
    return node;
  });

  const rings = [];
  [1.68, 2.05].forEach((radius, index) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.025, 8, 140), index ? signal : nerve);
    ring.rotation.set(0.9 - index * 0.28, index * 0.9, 0.3 + index * 0.5);
    rings.push(ring);
    group.add(ring);
  });

  group.userData.update = (time, pointer, energy) => {
    shell.rotation.set(time * 0.08, -time * 0.17, time * 0.04);
    nodes.forEach((node) => {
      const pulse = 1 + Math.sin(time * 1.6 + node.userData.phase) * 0.08 + energy * 0.08;
      node.scale.setScalar(pulse);
    });
    rings.forEach((ring, index) => {
      ring.rotation.z += 0.0012 * (index ? -1 : 1);
      ring.rotation.x += 0.00045;
    });
  };
  return group;
}

const makers = {
  nocturne: makeNocturne,
  chroma: makeChroma,
  tidal: makeTidal,
  solar: makeSolar,
  velvet: makeVelvet,
  horror: makeHorror,
  cybernetic: makeCybernetic
};

export function createSculptures(worlds) {
  return worlds.map((world, index) => {
    const group = makers[world.id](world.shader);
    group.name = `${world.id}-sculpture`;
    group.visible = index === 0;
    group.userData.strength = index === 0 ? 1 : 0;
    group.userData.targetStrength = index === 0 ? 1 : 0;
    group.userData.spin = 0.045 + index * 0.009;
    return group;
  });
}

export function setSculptureStrength(group, strength) {
  group.traverse((object) => {
    if (!object.material) return;
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach((material) => {
      material.opacity = (material.userData.baseOpacity ?? 1) * strength;
    });
  });
}
