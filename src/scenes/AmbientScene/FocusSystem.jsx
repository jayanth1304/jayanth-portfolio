import { BufferAttribute } from "three/src/core/BufferAttribute.js";
import { BufferGeometry } from "three/src/core/BufferGeometry.js";
import { BoxGeometry } from "three/src/geometries/BoxGeometry.js";
import { CircleGeometry } from "three/src/geometries/CircleGeometry.js";
import { CylinderGeometry } from "three/src/geometries/CylinderGeometry.js";
import { SphereGeometry } from "three/src/geometries/SphereGeometry.js";
import { AmbientLight } from "three/src/lights/AmbientLight.js";
import { MathUtils } from "three/src/math/MathUtils.js";
import { Vector3 } from "three/src/math/Vector3.js";
import { LineBasicMaterial } from "three/src/materials/LineBasicMaterial.js";
import { MeshBasicMaterial } from "three/src/materials/MeshBasicMaterial.js";
import { Group } from "three/src/objects/Group.js";
import { LineSegments } from "three/src/objects/LineSegments.js";
import { Mesh } from "three/src/objects/Mesh.js";

const palette = {
  amber: "#fdba74",
  cyan: "#67e8f9",
  lime: "#a3e635",
  offWhite: "#f4f7fb",
  violet: "#a78bfa",
};

const primaryConfigs = [
  {
    accent: "cyan",
    builder: createFrontendObject,
    label: "Frontend interface",
    position: [-2.95, 1.05, -0.35],
    scale: 1.02,
  },
  {
    accent: "violet",
    builder: createApiObject,
    label: "Backend and REST APIs",
    position: [2.75, 1.05, -0.15],
    scale: 1,
  },
  {
    accent: "lime",
    builder: createRagObject,
    label: "Applied AI and RAG",
    position: [-2.55, -1.45, 0.05],
    scale: 0.98,
  },
  {
    accent: "amber",
    builder: createResearchObject,
    label: "Research and testing",
    position: [2.7, -1.35, -0.05],
    scale: 1,
  },
];

const ambientTypes = ["database", "brackets", "container", "blockchain", "network"];
const colorCycle = ["cyan", "violet", "offWhite", "amber", "lime"];

function createSeededRandom(seed) {
  let value = seed;

  return function random() {
    value += 0x6d2b79f5;

    let next = value;

    next = Math.imul(next ^ (next >>> 15), next | 1);
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61);

    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function getViewportSpec(viewportClass) {
  if (viewportClass === "mobile") {
    return {
      ambientCount: 10,
      cameraScale: 0.72,
      primaryScale: 0.78,
      spreadX: 3.1,
      spreadY: 3.7,
    };
  }

  if (viewportClass === "tablet") {
    return {
      ambientCount: 18,
      cameraScale: 0.88,
      primaryScale: 0.9,
      spreadX: 4.4,
      spreadY: 3.3,
    };
  }

  return {
    ambientCount: 28,
    cameraScale: 1,
    primaryScale: 1,
    spreadX: 5.7,
    spreadY: 3.25,
  };
}

function createAmbientPosition(random, spec, index) {
  const orbit = index / Math.max(1, spec.ambientCount - 1);
  const angle = orbit * Math.PI * 2 + random() * 0.8;
  const radiusX = spec.spreadX * (0.5 + random() * 0.5);
  const radiusY = spec.spreadY * (0.44 + random() * 0.56);
  const position = new Vector3(
    Math.cos(angle) * radiusX + (random() - 0.5) * 0.62,
    Math.sin(angle) * radiusY + (random() - 0.5) * 0.48,
    -2.35 + random() * 3.2,
  );

  if (Math.abs(position.x) < 1.75 && Math.abs(position.y) < 1.08) {
    position.x += position.x < 0 ? -1.65 : 1.65;
  }

  return position;
}

function createMaterials() {
  const makeMeshMaterial = (color, opacity, wireframe = true) =>
    new MeshBasicMaterial({
      color,
      depthWrite: false,
      opacity,
      transparent: true,
      wireframe,
    });
  const makeLineMaterial = (color, opacity) =>
    new LineBasicMaterial({
      color,
      depthWrite: false,
      opacity,
      transparent: true,
    });

  return {
    ambientMesh: Object.fromEntries(
      Object.entries(palette).map(([name, color]) => [
        name,
        makeMeshMaterial(color, name === "offWhite" ? 0.14 : 0.18),
      ]),
    ),
    focusMesh: Object.fromEntries(
      Object.entries(palette).map(([name, color]) => [
        name,
        makeMeshMaterial(color, name === "offWhite" ? 0.28 : 0.42),
      ]),
    ),
    glowMesh: Object.fromEntries(
      Object.entries(palette).map(([name, color]) => [
        name,
        makeMeshMaterial(color, name === "offWhite" ? 0.06 : 0.09),
      ]),
    ),
    line: Object.fromEntries(
      Object.entries(palette).map(([name, color]) => [
        name,
        makeLineMaterial(color, name === "offWhite" ? 0.16 : 0.25),
      ]),
    ),
    packet: Object.fromEntries(
      Object.entries(palette).map(([name, color]) => [
        name,
        makeMeshMaterial(color, name === "offWhite" ? 0.38 : 0.52, false),
      ]),
    ),
  };
}

function disposeObject(object) {
  object.traverse((child) => {
    if (child.geometry) {
      child.geometry.dispose();
    }
  });
}

function disposeMaterialMap(materials) {
  Object.values(materials).forEach((materialGroup) => {
    Object.values(materialGroup).forEach((material) => material.dispose());
  });
}

function smoothFalloff(distance, innerRadius, outerRadius) {
  if (distance <= innerRadius) {
    return 1;
  }

  if (distance >= outerRadius) {
    return 0;
  }

  const progress = (distance - innerRadius) / (outerRadius - innerRadius);
  const smooth = progress * progress * (3 - 2 * progress);

  return (1 - smooth) ** 2;
}

function segmentGeometry(points) {
  const geometry = new BufferGeometry();
  const vertices = new Float32Array(points.length * 3);

  points.forEach((point, index) => {
    vertices[index * 3] = point[0];
    vertices[index * 3 + 1] = point[1];
    vertices[index * 3 + 2] = point[2] ?? 0;
  });
  geometry.setAttribute("position", new BufferAttribute(vertices, 3));

  return geometry;
}

function rectSegments(x, y, width, height, z = 0) {
  return [
    [x, y, z],
    [x + width, y, z],
    [x + width, y, z],
    [x + width, y - height, z],
    [x + width, y - height, z],
    [x, y - height, z],
    [x, y - height, z],
    [x, y, z],
  ];
}

function createSegments(points, material) {
  return new LineSegments(segmentGeometry(points), material);
}

function addNode(group, geometry, material, position, scale = 1) {
  const node = new Mesh(geometry, material);

  node.position.set(position[0], position[1], position[2] ?? 0);
  node.scale.setScalar(scale);
  group.add(node);

  return node;
}

function addPacket(group, geometry, material, from, to, phase, speed, scale = 1) {
  const packet = new Mesh(geometry, material);

  packet.scale.setScalar(scale);
  group.add(packet);

  return {
    from: new Vector3(from[0], from[1], from[2] ?? 0),
    mesh: packet,
    phase,
    speed,
    to: new Vector3(to[0], to[1], to[2] ?? 0),
  };
}

function createFrontendObject({ geometries, materials, enablePackets }) {
  const group = new Group();
  const packets = [];
  const lines = [
    ...rectSegments(-0.9, 0.58, 1.8, 1.18),
    [-0.9, 0.35, 0],
    [0.9, 0.35, 0],
    ...rectSegments(-0.68, 0.12, 0.52, 0.28),
    ...rectSegments(0.08, 0.12, 0.58, 0.28),
    ...rectSegments(-0.68, -0.3, 1.34, 0.22),
    ...rectSegments(-0.68, -0.64, 0.42, 0.18),
    ...rectSegments(-0.06, -0.64, 0.72, 0.18),
  ];

  group.add(createSegments(lines, materials.line.cyan));
  [[-0.72, 0.47, 0], [-0.56, 0.47, 0], [-0.4, 0.47, 0]].forEach((position) => {
    addNode(group, geometries.sphere, materials.packet.cyan, position, 0.07);
  });

  if (enablePackets) {
    packets.push(
      addPacket(group, geometries.packet, materials.packet.cyan, [-0.68, -0.41, 0], [0.62, -0.41, 0], 0.2, 0.34, 0.035),
    );
  }

  return { group, packets };
}

function createApiObject({ geometries, materials, enablePackets }) {
  const group = new Group();
  const packets = [];
  const endpoints = [
    [-0.95, 0.48, 0],
    [0.95, 0.42, 0],
    [-0.88, -0.48, 0],
    [0.92, -0.42, 0],
  ];
  const lines = endpoints.flatMap((endpoint) => [[0, 0, 0], endpoint]);

  addNode(group, geometries.sphere, materials.focusMesh.violet, [0, 0, 0], 0.28);
  endpoints.forEach((endpoint) => {
    addNode(group, geometries.sphere, materials.ambientMesh.offWhite, endpoint, 0.13);
  });
  group.add(createSegments(lines, materials.line.violet));

  if (enablePackets) {
    endpoints.forEach((endpoint, index) => {
      packets.push(
        addPacket(group, geometries.packet, materials.packet.violet, [0, 0, 0], endpoint, index * 0.7, 0.48 + index * 0.04, 0.04),
      );
    });
  }

  return { group, packets };
}

function createRagObject({ geometries, materials, enablePackets }) {
  const group = new Group();
  const packets = [];
  const nodes = [
    [-0.95, 0.36, 0],
    [-0.42, 0.08, 0],
    [0.08, 0.32, 0],
    [0.52, -0.04, 0],
    [0.96, 0.26, 0],
  ];
  const lines = [
    nodes[0],
    nodes[1],
    nodes[1],
    nodes[2],
    nodes[2],
    nodes[3],
    nodes[3],
    nodes[4],
    [-0.88, -0.3, 0],
    [-0.42, 0.08, 0],
    [-0.58, -0.62, 0],
    [0.52, -0.04, 0],
  ];

  addNode(group, geometries.box, materials.focusMesh.lime, nodes[0], 0.18);
  addNode(group, geometries.sphere, materials.focusMesh.lime, nodes[1], 0.13);
  addNode(group, geometries.sphere, materials.ambientMesh.offWhite, nodes[2], 0.12);
  addNode(group, geometries.sphere, materials.focusMesh.lime, nodes[3], 0.13);
  addNode(group, geometries.box, materials.focusMesh.lime, nodes[4], 0.16);
  addNode(group, geometries.box, materials.ambientMesh.offWhite, [-0.88, -0.3, 0], 0.12);
  addNode(group, geometries.box, materials.ambientMesh.offWhite, [-0.58, -0.62, 0], 0.1);
  group.add(createSegments(lines, materials.line.lime));

  if (enablePackets) {
    [[nodes[0], nodes[1]], [nodes[1], nodes[2]], [nodes[2], nodes[3]], [nodes[3], nodes[4]]].forEach(
      ([from, to], index) => {
        packets.push(
          addPacket(group, geometries.packet, materials.packet.lime, from, to, index * 0.54, 0.38, 0.036),
        );
      },
    );
  }

  return { group, packets };
}

function createResearchObject({ geometries, materials, enablePackets }) {
  const group = new Group();
  const packets = [];
  const start = [-0.96, 0.04, 0];
  const baseline = [-0.28, 0.4, 0];
  const intervention = [-0.28, -0.34, 0];
  const testA = [0.42, 0.4, 0];
  const testB = [0.42, -0.34, 0];
  const result = [0.98, 0.04, 0];
  const lines = [
    start,
    baseline,
    start,
    intervention,
    baseline,
    testA,
    intervention,
    testB,
    testA,
    result,
    testB,
    result,
  ];

  [start, baseline, intervention, testA, testB, result].forEach((node, index) => {
    addNode(group, index === 5 ? geometries.box : geometries.sphere, materials.focusMesh.amber, node, index === 5 ? 0.16 : 0.12);
  });
  group.add(createSegments(lines, materials.line.amber));

  if (enablePackets) {
    [[start, baseline], [start, intervention], [testA, result], [testB, result]].forEach(([from, to], index) => {
      packets.push(
        addPacket(group, geometries.packet, materials.packet.amber, from, to, index * 0.8, 0.32, 0.034),
      );
    });
  }

  return { group, packets };
}

function createAmbientSemanticObject(type, { accent, geometries, materials }) {
  const group = new Group();
  const material = materials.ambientMesh[accent];
  const lineMaterial = materials.line[accent];

  if (type === "database") {
    [-0.14, 0, 0.14].forEach((y) => {
      const layer = addNode(group, geometries.cylinder, material, [0, y, 0], 0.24);

      layer.rotation.x = Math.PI / 2;
    });
    return group;
  }

  if (type === "brackets") {
    group.add(
      createSegments(
        [
          [-0.34, 0.32, 0],
          [-0.58, 0, 0],
          [-0.58, 0, 0],
          [-0.34, -0.32, 0],
          [0.34, 0.32, 0],
          [0.58, 0, 0],
          [0.58, 0, 0],
          [0.34, -0.32, 0],
        ],
        lineMaterial,
      ),
    );
    return group;
  }

  if (type === "container") {
    addNode(group, geometries.box, material, [0, 0, 0], 0.5);
    group.add(createSegments([[-0.26, -0.26, 0.3], [0.26, 0.26, -0.3], [-0.26, 0.26, 0.3], [0.26, -0.26, -0.3]], lineMaterial));
    return group;
  }

  if (type === "blockchain") {
    const left = addNode(group, geometries.hex, material, [-0.34, 0.02, 0], 0.42);
    const right = addNode(group, geometries.hex, material, [0.34, -0.02, 0], 0.42);

    left.rotation.z = Math.PI / 6;
    right.rotation.z = Math.PI / 6;
    group.add(createSegments([[-0.18, 0, 0], [0.18, 0, 0]], lineMaterial));
    return group;
  }

  const nodes = [
    [-0.38, 0.2, 0],
    [0.04, 0.32, 0],
    [0.42, 0.08, 0],
    [-0.08, -0.28, 0],
  ];

  nodes.forEach((node) => addNode(group, geometries.sphere, material, node, 0.07));
  group.add(createSegments([nodes[0], nodes[1], nodes[1], nodes[2], nodes[1], nodes[3], nodes[3], nodes[2]], lineMaterial));

  return group;
}

function createMotionObject({
  accent,
  basePosition,
  isFocus,
  label,
  objectGroup,
  packets,
  random,
  scale,
  viewportClass,
}) {
  const group = new Group();

  group.name = label;
  group.position.copy(basePosition);
  group.scale.setScalar(scale);
  group.add(objectGroup);

  return {
    accent,
    basePosition: basePosition.clone(),
    currentPosition: basePosition.clone(),
    depthFactor: MathUtils.clamp((basePosition.z + 2.4) / 4.8, 0.2, 1),
    floatPhase: random() * Math.PI * 2,
    floatSpeed: 0.1 + random() * (viewportClass === "mobile" ? 0.07 : 0.16),
    group,
    isFocus,
    packets,
    rotationSpeed: new Vector3(
      (random() - 0.5) * (isFocus ? 0.07 : 0.15),
      (random() - 0.5) * (isFocus ? 0.09 : 0.18),
      (random() - 0.5) * (isFocus ? 0.055 : 0.13),
    ),
    rotationVelocity: new Vector3(),
    velocity: new Vector3(),
  };
}

export function getAmbientObjectCount(viewportClass) {
  const spec = getViewportSpec(viewportClass);

  return spec.ambientCount + primaryConfigs.length;
}

export function createFocusSystem({ disablePointer = false, viewportClass = "desktop" }) {
  const group = new Group();
  const random = createSeededRandom(8675309);
  const spec = getViewportSpec(viewportClass);
  const objects = [];
  const pointerTarget = new Vector3();
  const tempDirection = new Vector3();
  const tempDrift = new Vector3();
  const tempPacket = new Vector3();
  const geometries = {
    box: new BoxGeometry(1, 1, 0.04),
    cylinder: new CylinderGeometry(0.42, 0.42, 0.12, 24, 1, true),
    hex: new CircleGeometry(0.38, 6),
    packet: new SphereGeometry(0.08, 8, 8),
    sphere: new SphereGeometry(0.3, 12, 8),
  };
  const materials = createMaterials();
  const enablePackets = viewportClass !== "mobile";
  let pointerActive = false;
  let scrollProgress = 0;

  group.scale.setScalar(spec.cameraScale);
  group.add(new AmbientLight("#ffffff", 0.5));

  primaryConfigs.forEach((config, index) => {
    const semanticObject = config.builder({
      enablePackets,
      geometries,
      materials,
    });
    const motionObject = createMotionObject({
      accent: config.accent,
      basePosition: new Vector3(...config.position),
      isFocus: true,
      label: config.label,
      objectGroup: semanticObject.group,
      packets: semanticObject.packets,
      random,
      scale: config.scale * spec.primaryScale,
      viewportClass,
    });

    motionObject.group.rotation.set(index * 0.08, index * 0.1, index * 0.04);
    objects.push(motionObject);
    group.add(motionObject.group);
  });

  for (let index = 0; index < spec.ambientCount; index += 1) {
    const accent = colorCycle[index % colorCycle.length];
    const type = ambientTypes[index % ambientTypes.length];
    const basePosition = createAmbientPosition(random, spec, index);
    const objectGroup = createAmbientSemanticObject(type, {
      accent,
      geometries,
      materials,
    });
    const motionObject = createMotionObject({
      accent,
      basePosition,
      isFocus: false,
      label: `${type} ambient ${index + 1}`,
      objectGroup,
      packets: [],
      random,
      scale: 0.22 + random() * (viewportClass === "mobile" ? 0.16 : 0.26),
      viewportClass,
    });

    objects.push(motionObject);
    group.add(motionObject.group);
  }

  function setPointerHit(position) {
    if (disablePointer) {
      return;
    }

    pointerTarget.copy(position);
    pointerActive = true;
  }

  function clearPointerHit() {
    pointerActive = false;
  }

  function setScrollProgress(value) {
    scrollProgress = MathUtils.clamp(value, 0, 1);
  }

  function updatePackets(object, elapsed) {
    object.packets.forEach((packet) => {
      const progress = 0.5 + Math.sin(elapsed * packet.speed + packet.phase) * 0.5;

      tempPacket.lerpVectors(packet.from, packet.to, progress);
      packet.mesh.position.copy(tempPacket);
    });
  }

  function update(delta, elapsed) {
    const clampedDelta = Math.min(delta, 0.05);
    const innerRadius = viewportClass === "desktop" ? 1.15 : 0.95;
    const outerRadius = viewportClass === "desktop" ? 3.2 : 2.45;
    const pointerStrength = viewportClass === "desktop" ? 7.5 : 5.6;
    const springStrength = 4.8;
    const damping = 0.78;
    const scrollOffset = (scrollProgress - 0.5) * (viewportClass === "desktop" ? 0.34 : 0.18);

    objects.forEach((object, index) => {
      tempDrift.set(
        scrollOffset * object.depthFactor * (object.basePosition.x > 0 ? -1 : 1),
        Math.sin(elapsed * object.floatSpeed + object.floatPhase) * (object.isFocus ? 0.08 : 0.06),
        Math.cos(elapsed * object.floatSpeed * 0.72 + object.floatPhase) * 0.06,
      );

      if (pointerActive) {
        const distance = object.currentPosition.distanceTo(pointerTarget);
        const influence = smoothFalloff(distance, innerRadius, outerRadius);

        if (influence > 0.001) {
          tempDirection.copy(object.currentPosition).sub(pointerTarget);

          if (tempDirection.lengthSq() < 0.0001) {
            tempDirection.set(Math.cos(index), Math.sin(index), 0.15);
          }

          tempDirection.normalize();
          object.velocity.addScaledVector(
            tempDirection,
            pointerStrength * influence * (object.isFocus ? 1.04 : 0.74) * clampedDelta,
          );
          object.rotationVelocity.x += tempDirection.y * influence * clampedDelta * 0.9;
          object.rotationVelocity.y += tempDirection.x * influence * clampedDelta * -1.05;
        }
      }

      tempDirection.copy(object.basePosition).add(tempDrift).sub(object.currentPosition);
      object.velocity.addScaledVector(tempDirection, springStrength * clampedDelta);
      object.velocity.multiplyScalar(MathUtils.damp(1, damping, 8, clampedDelta));
      object.currentPosition.addScaledVector(object.velocity, clampedDelta);
      object.group.position.copy(object.currentPosition);

      object.rotationVelocity.x = MathUtils.damp(object.rotationVelocity.x, 0, 4.2, clampedDelta);
      object.rotationVelocity.y = MathUtils.damp(object.rotationVelocity.y, 0, 4.2, clampedDelta);
      object.rotationVelocity.z = MathUtils.damp(object.rotationVelocity.z, 0, 4.2, clampedDelta);
      object.group.rotation.x += (object.rotationSpeed.x + object.rotationVelocity.x) * clampedDelta;
      object.group.rotation.y += (object.rotationSpeed.y + object.rotationVelocity.y) * clampedDelta;
      object.group.rotation.z += (object.rotationSpeed.z + object.rotationVelocity.z) * clampedDelta;

      if (enablePackets) {
        updatePackets(object, elapsed);
      }
    });
  }

  function dispose() {
    disposeObject(group);
    Object.values(geometries).forEach((geometry) => geometry.dispose());
    disposeMaterialMap(materials);
  }

  return {
    clearPointerHit,
    dispose,
    group,
    objectCount: objects.length,
    setPointerHit,
    setScrollProgress,
    update,
  };
}
