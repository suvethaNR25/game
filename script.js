"use strict";

const STORAGE_KEY = "blacksmith-bellows-progress-v1";
const WIDTH = 960;
const HEIGHT = 540;
const STEP = Math.PI / 36;
const FINE_STEP = Math.PI / 180;
const LEVELS = [
  {
    title: "The First Forge",
    route: [
      { from: [78, 380], to: [300, 380] },
      { id: "bridge-1", from: [300, 380], to: [458, 380] },
      { from: [458, 380], to: [870, 380] }
    ],
    bridges: [{ id: "bridge-1", name: "Bridge 1", offset: 25 }],
    gears: []
  },
  {
    title: "Coupled Gear Chamber",
    route: [
      { from: [78, 390], to: [230, 390] },
      { id: "bridge-1", from: [230, 390], to: [382, 348] },
      { from: [382, 348], to: [510, 348] },
      { id: "bridge-2", from: [510, 348], to: [670, 390] },
      { from: [670, 390], to: [870, 390] }
    ],
    bridges: [
      { id: "bridge-1", name: "Bridge 1", offset: -20 },
      { id: "bridge-2", name: "Bridge 2", offset: 25 }
    ],
    gears: [{ id: "gear-1", name: "Coupled gears", x: 492, y: 475, offset: 35 }]
  },
  {
    title: "The Cinder Maze",
    route: [
      { from: [78, 400], to: [200, 400] },
      { id: "bridge-1", from: [200, 400], to: [345, 360] },
      { from: [345, 360], to: [426, 360] },
      { id: "bridge-2", from: [426, 360], to: [570, 405] },
      { from: [570, 405], to: [650, 405] },
      { id: "bridge-3", from: [650, 405], to: [805, 345] },
      { from: [805, 345], to: [870, 345] }
    ],
    bridges: [
      { id: "bridge-1", name: "Bridge 1", offset: 20 },
      { id: "bridge-2", name: "Bridge 2", offset: -25 },
      { id: "bridge-3", name: "Bridge 3", offset: 20 }
    ],
    gears: [{ id: "gear-1", name: "Coupled gears", x: 492, y: 475, offset: -40 }]
  },
  {
    title: "The Ironworks Challenge",
    route: [
      { from: [78, 405], to: [205, 405] },
      { id: "bridge-1", from: [205, 405], to: [350, 365] },
      { from: [350, 365], to: [447, 365] },
      { id: "bridge-2", from: [447, 365], to: [598, 410] },
      { from: [598, 410], to: [702, 410] },
      { id: "bridge-3", from: [702, 410], to: [836, 365] },
      { from: [836, 365], to: [870, 365] }
    ],
    bridges: [
      { id: "bridge-1", name: "Bridge 1", offset: -25 },
      { id: "bridge-2", name: "Bridge 2", offset: 20 },
      { id: "bridge-3", name: "Bridge 3", offset: -20 }
    ],
    gears: [
      { id: "gear-1", name: "Gear pair 1", x: 390, y: 475, offset: 30 },
      { id: "gear-2", name: "Gear pair 2", x: 590, y: 475, offset: -35 }
    ]
  },
  {
    title: "The Master Blacksmith",
    route: [
      { from: [78, 410], to: [186, 410] },
      { id: "bridge-1", from: [186, 410], to: [321, 365] },
      { from: [321, 365], to: [400, 365] },
      { id: "bridge-2", from: [400, 365], to: [538, 405] },
      { from: [538, 405], to: [618, 405] },
      { id: "bridge-3", from: [618, 405], to: [757, 350] },
      { from: [757, 350], to: [870, 350] }
    ],
    bridges: [
      { id: "bridge-1", name: "Bridge 1", offset: 25 },
      { id: "bridge-2", name: "Bridge 2", offset: -20 },
      { id: "bridge-3", name: "Bridge 3", offset: 25 }
    ],
    gears: [
      { id: "gear-1", name: "Gear pair 1", x: 390, y: 475, offset: -30 },
      { id: "gear-2", name: "Gear pair 2", x: 590, y: 475, offset: 35 }
    ]
  }
];

const ROOM_THEMES = [
  {
    label: "THE FIRST FORGE",
    wall: ["#28211d", "#211b17", "#171412"],
    pipes: [[176, 108, 325], [594, 92, 765]],
    gears: [[256, 150, 32, 0.12, "iron"], [704, 142, 40, -0.09, "bronze"]],
    bellows: [[181, 250, 0.82, 0.1, 1], [709, 250, 0.74, 2, -1]],
    furnaces: [[45, 205, 104, 120, 0.2], [422, 190, 116, 132, 1.1], [811, 207, 104, 120, 2.2]]
  },
  {
    label: "COUPLED GEAR HALL",
    wall: ["#262124", "#211b1b", "#171416"],
    pipes: [[138, 94, 360], [550, 108, 810]],
    gears: [[305, 149, 36, -0.1, "bronze"], [682, 148, 42, 0.08, "iron"]],
    bellows: [[194, 248, 0.78, 0.7, 1], [711, 249, 0.76, 1.9, -1]],
    furnaces: [[58, 194, 116, 132, 0.4], [416, 212, 110, 110, 1.4], [782, 194, 116, 132, 2.5]]
  },
  {
    label: "THE CINDER MAZE",
    wall: ["#2b211b", "#231a16", "#18120f"],
    pipes: [[166, 94, 342], [615, 104, 805]],
    gears: [[236, 145, 34, 0.1, "iron"], [724, 146, 44, -0.07, "bronze"]],
    bellows: [[153, 252, 0.7, 1.4, 1], [480, 252, 0.74, 0.1, -1], [760, 252, 0.68, 2.1, 1]],
    furnaces: [[38, 218, 98, 108, 0.7], [220, 193, 108, 124, 1.5], [636, 199, 116, 120, 2.4], [824, 221, 96, 105, 3]]
  },
  {
    label: "THE IRONWORKS",
    wall: ["#262523", "#201d1b", "#151515"],
    pipes: [[155, 110, 355], [583, 94, 824]],
    gears: [[274, 146, 40, -0.08, "bronze"], [697, 140, 34, 0.12, "iron"]],
    bellows: [[201, 254, 0.72, 0.7, 1], [548, 254, 0.74, 1.8, -1]],
    furnaces: [[48, 199, 112, 129, 0.9], [336, 205, 100, 122, 1.8], [623, 202, 112, 125, 2.5], [804, 190, 110, 134, 3.1]]
  },
  {
    label: "THE MASTER FOUNDRY",
    wall: ["#2a201c", "#211815", "#171211"],
    pipes: [[190, 96, 376], [580, 100, 778]],
    gears: [[260, 145, 36, 0.07, "iron"], [700, 145, 43, -0.11, "bronze"]],
    bellows: [[200, 245, 0.8, 1.2, 1], [700, 247, 0.8, 2.2, -1]],
    furnaces: [[45, 192, 114, 132, 0.3], [421, 181, 118, 141, 1.1], [804, 192, 114, 132, 2.1]]
  }
];

function angleDifference(angle, target) {
  let difference = angle - target;
  while (difference > Math.PI) difference -= Math.PI * 2;
  while (difference < -Math.PI) difference += Math.PI * 2;
  return difference;
}

class PuzzleRing {
  constructor(config) {
    this.id = config.id;
    this.gearId = config.gearId;
    this.x = config.x;
    this.y = config.y;
    this.radius = config.radius;
    this.material = config.material;
    this.targetAngle = config.targetAngle;
    this.minAngle = config.minAngle;
    this.maxAngle = config.maxAngle;
    this.angle = config.angle;
    this.renderAngle = config.angle;
  }

  setAngle(angle) {
    this.angle = angle;
  }

  isWithinLimits(angle) {
    return angle >= this.minAngle && angle <= this.maxAngle;
  }

  isAligned() {
    return Math.abs(angleDifference(this.angle, this.targetAngle)) <= FINE_STEP / 2;
  }

  update(dt) {
    const difference = angleDifference(this.angle, this.renderAngle);
    this.renderAngle += difference * Math.min(1, dt * 14);
    if (Math.abs(difference) < 0.001) this.renderAngle = this.angle;
  }
}

class Gear {
  constructor(config) {
    this.id = config.id;
    this.x = config.x;
    this.y = config.y;
    this.radius = config.radius;
    this.teeth = config.teeth;
    this.material = config.material;
    this.minAngle = config.minAngle;
    this.maxAngle = config.maxAngle;
    this.angle = config.angle;
    this.renderAngle = config.angle;
  }

  update(dt) {
    const difference = angleDifference(this.angle, this.renderAngle);
    this.renderAngle += difference * Math.min(1, dt * 14);
    if (Math.abs(difference) < 0.001) this.renderAngle = this.angle;
  }
}

class GearTrain {
  constructor(gears, connections, rings) {
    this.gears = gears;
    this.gearsById = new Map(gears.map((gear) => [gear.id, gear]));
    this.connections = connections;
    this.rings = rings;
    this.ringsByGearId = new Map(rings.map((ring) => [ring.gearId, ring]));
  }

  rotateFrom(id, rotation) {
    const source = this.gearsById.get(id);
    if (!source) return false;
    const sourceAngle = source.angle + rotation;
    const sourceRing = this.ringsByGearId.get(id);
    if (sourceAngle < source.minAngle || sourceAngle > source.maxAngle ||
      (sourceRing && !sourceRing.isWithinLimits(sourceAngle))) return false;
    const proposedAngles = new Map([[source.id, sourceAngle]]);
    const queue = [source.id];

    while (queue.length) {
      const currentId = queue.shift();
      const current = this.gearsById.get(currentId);
      for (const connection of this.connections) {
        const neighborId = connection.from === current.id
          ? connection.to
          : connection.to === current.id ? connection.from : null;
        if (!neighborId) continue;
        const neighbor = this.gearsById.get(neighborId);
        if (!neighbor) continue;
        const nextAngle = -proposedAngles.get(current.id) * current.teeth / neighbor.teeth;
        if (proposedAngles.has(neighborId)) {
          if (Math.abs(angleDifference(proposedAngles.get(neighborId), nextAngle)) > 0.001) return false;
          continue;
        }
        const ring = this.ringsByGearId.get(neighborId);
        if (nextAngle < neighbor.minAngle || nextAngle > neighbor.maxAngle ||
          (ring && !ring.isWithinLimits(nextAngle))) return false;
        proposedAngles.set(neighborId, nextAngle);
        queue.push(neighborId);
      }
    }

    proposedAngles.forEach((angle, gearId) => {
      const gear = this.gearsById.get(gearId);
      gear.angle = angle;
      const ring = this.ringsByGearId.get(gearId);
      if (ring) ring.setAngle(angle);
    });
    return true;
  }

  isSynchronized() {
    const gearsAligned = this.connections.every((connection) => {
      const from = this.gearsById.get(connection.from);
      const to = this.gearsById.get(connection.to);
      if (!from || !to) return false;
      const expected = -from.angle * from.teeth / to.teeth;
      return Math.abs(angleDifference(to.angle, expected)) < 0.001;
    });
    const ringsAligned = this.rings.every((ring) => {
      const gear = this.gearsById.get(ring.gearId);
      return gear &&
        Math.abs(angleDifference(ring.angle, gear.angle)) < 0.001 &&
        ring.isWithinLimits(ring.angle) &&
        ring.isAligned();
    });
    return gearsAligned && ringsAligned;
  }

  update(dt) {
    this.gears.forEach((gear) => gear.update(dt));
    this.rings.forEach((ring) => ring.update(dt));
  }
}

class Mechanism {
  constructor(config, type) {
    this.id = config.id;
    this.name = config.name;
    this.type = type;
    this.offset = config.offset;
    if (type === "gear") {
      this.x = config.x;
      this.y = config.y;
    } else {
      this.from = config.from;
      this.to = config.to;
      this.x = (config.from[0] + config.to[0]) / 2;
      this.y = (config.from[1] + config.to[1]) / 2;
      this.length = Math.hypot(config.to[0] - config.from[0], config.to[1] - config.from[1]);
    }
    this._angle = this.targetAngle() + this.offset * Math.PI / 180;
    if (type === "gear") {
      const gearOffset = 22;
      const radius = 23;
      const minAngle = -Math.PI / 3;
      const maxAngle = Math.PI / 3;
      const gears = [
        new Gear({
          id: `${this.id}-driver`,
          x: this.x - gearOffset,
          y: this.y,
          radius,
          teeth: 12,
          material: "bronze",
          minAngle,
          maxAngle,
          angle: this._angle
        }),
        new Gear({
          id: `${this.id}-follower`,
          x: this.x + gearOffset,
          y: this.y,
          radius,
          teeth: 12,
          material: "iron",
          minAngle,
          maxAngle,
          angle: -this._angle
        })
      ];
      const rings = gears.map((gear) => new PuzzleRing({
        id: `${gear.id}-ring`,
        gearId: gear.id,
        x: gear.x,
        y: gear.y,
        radius: gear.radius + 8,
        material: gear.material,
        targetAngle: 0,
        minAngle,
        maxAngle,
        angle: gear.angle
      }));
      this.gearTrain = new GearTrain(
        gears,
        [{ from: `${this.id}-driver`, to: `${this.id}-follower` }],
        rings
      );
    }
  }

  get angle() {
    return this.gearTrain ? this.gearTrain.gears[0].angle : this._angle;
  }

  targetAngle() {
    if (this.type === "gear") return 0;
    return Math.atan2(this.to[1] - this.from[1], this.to[0] - this.from[0]);
  }

  rotate(direction, increment = STEP) {
    if (this.gearTrain) {
      return this.gearTrain.rotateFrom(`${this.id}-driver`, direction * increment);
    } else {
      this._angle += direction * increment;
      return true;
    }
  }

  calibrationError() {
    return angleDifference(this.angle, this.targetAngle());
  }

  isCalibrated() {
    const aligned = Math.abs(this.calibrationError()) <= FINE_STEP / 2;
    return aligned && (!this.gearTrain || this.gearTrain.isSynchronized());
  }

  endpoints() {
    const half = this.length / 2;
    const dx = Math.cos(this.angle) * half;
    const dy = Math.sin(this.angle) * half;
    return [[this.x - dx, this.y - dy], [this.x + dx, this.y + dy]];
  }
}

class Marble {
  constructor(x, y) {
    this.radius = 11;
    this.gravity = 600;
    this.rollingFriction = 18;
    this.airFriction = 0.025;
    this.launchSpeed = 450;
    this.reset(x, y);
  }

  reset(x, y, velocityX = this.launchSpeed, velocityY = 0) {
    this.x = x;
    this.y = y;
    this.velocityX = velocityX;
    this.velocityY = velocityY;
    this.rotation = 0;
    this.angularVelocity = 0;
  }

  update(dt, segments, draftAcceleration = { x: 0, y: 0 }) {
    if (!segments.length) return;
    const substepCount = Math.max(1, Math.ceil(dt / (1 / 120)));
    const substep = dt / substepCount;

    for (let step = 0; step < substepCount; step += 1) {
      this.velocityX += draftAcceleration.x * substep;
      this.velocityY += (this.gravity + draftAcceleration.y) * substep;
      const airDamping = Math.exp(-this.airFriction * substep);
      this.velocityX *= airDamping;
      this.velocityY *= airDamping;
      this.x += this.velocityX * substep;
      this.y += this.velocityY * substep;

      const contact = this.resolveCollisions(segments);
      if (contact) {
        const normalVelocity = this.velocityX * contact.normalX + this.velocityY * contact.normalY;
        if (normalVelocity < 0) {
          this.velocityX -= contact.normalX * normalVelocity;
          this.velocityY -= contact.normalY * normalVelocity;
        }

        const tangentX = -contact.normalY;
        const tangentY = contact.normalX;
        const tangentVelocity = this.velocityX * tangentX + this.velocityY * tangentY;
        const friction = Math.min(Math.abs(tangentVelocity), this.rollingFriction * substep);
        const frictionDirection = Math.sign(tangentVelocity);
        this.velocityX -= tangentX * friction * frictionDirection;
        this.velocityY -= tangentY * friction * frictionDirection;
        this.angularVelocity =
          (this.velocityX * tangentX + this.velocityY * tangentY) / this.radius;
      }

      this.rotation += this.angularVelocity * substep;
    }
  }

  resolveCollisions(segments) {
    let contact = null;
    for (let pass = 0; pass < 3; pass += 1) {
      let deepest = null;
      for (const segment of segments) {
        const dx = segment[2] - segment[0];
        const dy = segment[3] - segment[1];
        const lengthSquared = dx * dx + dy * dy;
        if (!lengthSquared) continue;

        const ratio = Math.max(0, Math.min(1,
          ((this.x - segment[0]) * dx + (this.y - segment[1]) * dy) / lengthSquared
        ));
        const closestX = segment[0] + dx * ratio;
        const closestY = segment[1] + dy * ratio;
        const offsetX = this.x - closestX;
        const offsetY = this.y - closestY;
        const distance = Math.hypot(offsetX, offsetY);
        if (distance >= this.radius || !distance) continue;

        let normalX;
        let normalY;
        let penetration;
        if (ratio > 0 && ratio < 1) {
          normalX = dy / Math.sqrt(lengthSquared);
          normalY = -dx / Math.sqrt(lengthSquared);
          const signedDistance = offsetX * normalX + offsetY * normalY;
          if (signedDistance <= -this.radius || signedDistance >= this.radius) continue;
          penetration = this.radius - signedDistance;
        } else {
          normalX = offsetX / distance;
          normalY = offsetY / distance;
          const surfaceNormalX = dy / Math.sqrt(lengthSquared);
          const surfaceNormalY = -dx / Math.sqrt(lengthSquared);
          if (normalX * surfaceNormalX + normalY * surfaceNormalY <= 0) continue;
          penetration = this.radius - distance;
        }

        if (!deepest || penetration > deepest.penetration) {
          deepest = { normalX, normalY, penetration };
        }
      }

      if (!deepest) break;
      this.x += deepest.normalX * deepest.penetration;
      this.y += deepest.normalY * deepest.penetration;
      contact = deepest;
    }
    return contact;
  }

  draw(ctx) {
    const shine = ctx.createRadialGradient(
      this.x - this.radius * 0.35, this.y - this.radius * 0.4, 1,
      this.x, this.y, this.radius * 1.2
    );
    shine.addColorStop(0, "#fff0ce");
    shine.addColorStop(0.35, "#e8b86d");
    shine.addColorStop(1, "#9d5639");
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.shadowColor = "rgba(235, 174, 94, 0.75)";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = shine;
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.arc(this.x - 3.5, this.y - 4, 2.1, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 235, 0.8)";
    ctx.fill();
  }
}

class CharcoalDraftSystem {
  constructor() {
    this.period = 7.5;
    this.warningDuration = 1.7;
    this.activeDuration = 2.2;
    this.safeZoneFractions = [0.4, 0.7];
    this.zones = [
      { x: 218, y: 460, radius: 250, direction: 1, phaseOffset: 0 },
      { x: 739, y: 460, radius: 250, direction: -1, phaseOffset: 0.8 }
    ];
  }

  cycleAt(zone, elapsed) {
    const cycleTime = ((elapsed + zone.phaseOffset) % this.period + this.period) % this.period;
    if (cycleTime < this.warningDuration) {
      return { state: "warning", remaining: this.warningDuration - cycleTime };
    }
    if (cycleTime < this.warningDuration + this.activeDuration) {
      return {
        state: "active",
        remaining: this.warningDuration + this.activeDuration - cycleTime
      };
    }
    return { state: "calm", remaining: this.period - cycleTime };
  }

  getSafeZones(segments, marbleRadius) {
    const lengths = segments.map((segment) => Math.hypot(
      segment[2] - segment[0],
      segment[3] - segment[1]
    ));
    const routeLength = lengths.reduce((total, length) => total + length, 0);
    if (!routeLength) return [];

    return this.safeZoneFractions.map((fraction) => {
      let distance = routeLength * fraction;
      let segmentIndex = lengths.length - 1;
      for (let index = 0; index < lengths.length; index += 1) {
        if (distance <= lengths[index]) {
          segmentIndex = index;
          break;
        }
        distance -= lengths[index];
      }

      const segment = segments[segmentIndex];
      const length = lengths[segmentIndex];
      const dx = segment[2] - segment[0];
      const dy = segment[3] - segment[1];
      const tangentX = dx / length;
      const tangentY = dy / length;
      const normalX = tangentY;
      const normalY = -tangentX;
      const ratio = Math.min(1, distance / length);
      return {
        x: segment[0] + dx * ratio + normalX * (marbleRadius + 2),
        y: segment[1] + dy * ratio + normalY * (marbleRadius + 2),
        angle: Math.atan2(dy, dx),
        radius: 55
      };
    });
  }

  getEffect(marble, elapsed, segments) {
    const safeZones = this.getSafeZones(segments, marble.radius);
    const sheltered = safeZones.some((safeZone) =>
      Math.hypot(marble.x - safeZone.x, marble.y - safeZone.y) <= safeZone.radius
    );
    const cycles = this.zones.map((zone) => this.cycleAt(zone, elapsed));
    const active = cycles.some((cycle) => cycle.state === "active");
    const warning = cycles.some((cycle) => cycle.state === "warning");
    let accelerationX = 0;
    let accelerationY = 0;

    if (!sheltered) {
      this.zones.forEach((zone, index) => {
        if (cycles[index].state !== "active") return;
        const distance = Math.hypot(marble.x - zone.x, marble.y - zone.y);
        if (distance >= zone.radius) return;
        const strength = 1 - distance / zone.radius;
        accelerationX += zone.direction * 100 * strength;
        accelerationY -= 45 * strength;
      });
    }

    let statusKey = "calm";
    let statusText = "Drafts calm · keep an eye on the charcoal";
    if (active && sheltered) {
      statusKey = "safe";
      statusText = "Safe zone · sheltered from active drafts";
    } else if (active) {
      statusKey = "active";
      statusText = "Draft active · move through a marked safe zone";
    } else if (warning) {
      statusKey = "warning";
      const nextDraft = Math.min(...cycles
        .filter((cycle) => cycle.state === "warning")
        .map((cycle) => cycle.remaining));
      statusText = nextDraft <= 1
        ? "Draft warning · gusts imminent"
        : `Draft warning · gusts in ${Math.ceil(nextDraft)}s`;
    }

    return {
      acceleration: { x: accelerationX, y: accelerationY },
      safeZones,
      sheltered,
      statusKey,
      statusText
    };
  }

  draw(ctx, animationTime, elapsed, segments, marbleRadius) {
    const safeZones = this.getSafeZones(segments, marbleRadius);
    for (const zone of this.zones) {
      this.drawPlume(ctx, zone, animationTime, this.cycleAt(zone, elapsed).state);
    }
    this.drawSafeZones(ctx, safeZones);
  }

  drawPlume(ctx, zone, animationTime, state) {
    const color = state === "active" ? "#f17e43" : state === "warning" ? "#e4b46e" : "#8e7965";
    const strength = state === "active" ? 0.75 : state === "warning" ? 0.52 : 0.24;
    ctx.save();
    ctx.lineWidth = state === "active" ? 2.4 : 1.5;
    ctx.strokeStyle = color;
    ctx.globalAlpha = strength;
    for (let stream = 0; stream < 3; stream += 1) {
      const offset = (stream - 1) * 11;
      const sway = Math.sin(animationTime * (state === "active" ? 4 : 1.8) + stream) * 8;
      ctx.beginPath();
      ctx.moveTo(zone.x + offset, 505);
      ctx.bezierCurveTo(
        zone.x + offset + sway, 480,
        zone.x + offset - sway, 445,
        zone.x + offset + sway * 0.45, 416
      );
      ctx.stroke();
    }

    for (let ember = 0; ember < 4; ember += 1) {
      const rise = (animationTime * (state === "active" ? 0.72 : 0.34) + ember * 0.25) % 1;
      const x = zone.x + Math.sin(animationTime * 2 + ember * 1.7) * (8 + ember * 2);
      const y = 505 - rise * 92;
      ctx.globalAlpha = strength * (1 - rise * 0.55);
      ctx.fillStyle = state === "active" ? "#ffb25f" : color;
      ctx.beginPath();
      ctx.arc(x, y, state === "active" ? 2.4 : 1.7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    if (state === "calm") return;
    ctx.save();
    const indicatorY = 405;
    ctx.fillStyle = state === "active" ? "rgba(102, 39, 22, 0.9)" : "rgba(66, 48, 30, 0.9)";
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(zone.x, indicatorY, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff0ce";
    ctx.font = "bold 12px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(state === "active" ? "↑" : "!", zone.x, indicatorY);
    ctx.restore();
  }

  drawSafeZones(ctx, safeZones) {
    for (const zone of safeZones) {
      ctx.save();
      ctx.translate(zone.x, zone.y);
      ctx.rotate(zone.angle);
      ctx.fillStyle = "rgba(142, 164, 120, 0.2)";
      ctx.strokeStyle = "rgba(169, 192, 146, 0.88)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.ellipse(0, 0, zone.radius - 6, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#c5d5ad";
      ctx.font = "bold 8px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("SAFE", 0, -18);
      ctx.restore();
    }
  }
}

class Game {
  constructor() {
    this.canvas = document.querySelector("#game-canvas");
    this.ctx = this.canvas.getContext("2d");
    this.status = document.querySelector("#game-status");
    this.progress = this.loadProgress();
    this.levelIndex = 0;
    this.selectedId = null;
    this.mechanisms = [];
    this.marble = null;
    this.draftSystem = new CharcoalDraftSystem();
    this.draftStatusKey = null;
    this.state = "menu";
    this.elapsed = 0;
    this.moves = 0;
    this.lastTime = 0;
    this.dragMechanism = null;
    this.animationTime = 0;
    this.embers = Array.from({ length: 28 }, (_, index) => ({
      x: (index * 137 + 41) % WIDTH,
      y: 205 + (index * 61) % 310,
      speed: 12 + index % 5 * 5,
      drift: 5 + index % 4 * 3,
      phase: index * 1.7,
      size: 1 + index % 3
    }));
    this.resizeCanvas();
    this.bindEvents();
    this.renderLevelList();
    this.updateMenuProgress();
    requestAnimationFrame((time) => this.frame(time));
  }

  loadProgress() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return { unlocked: 1, bestScores: {} };
      const parsed = JSON.parse(saved);
      const unlocked = Number.isInteger(parsed.unlocked) ? parsed.unlocked : 1;
      return {
        unlocked: Math.max(1, Math.min(LEVELS.length, unlocked)),
        bestScores: parsed.bestScores && typeof parsed.bestScores === "object" ? parsed.bestScores : {}
      };
    } catch (error) {
      this.status.textContent = "Saved progress could not be read. You can still play; progress may not persist.";
      return { unlocked: 1, bestScores: {} };
    }
  }

  saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
    } catch (error) {
      this.status.textContent = "Progress could not be saved in this browser. Your current run is unaffected.";
    }
  }

  resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = WIDTH * ratio;
    this.canvas.height = HEIGHT * ratio;
    this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  bindEvents() {
    window.addEventListener("resize", () => this.resizeCanvas());
    document.querySelector(".brand").addEventListener("click", (event) => {
      event.preventDefault();
      this.closeAllDialogs();
      this.showScreen("main-menu");
    });
    document.querySelector("#play-button").addEventListener("click", () => {
      this.startLevel(Math.min(this.progress.unlocked, LEVELS.length) - 1);
    });
    document.querySelector("#level-select-button").addEventListener("click", () => this.showScreen("level-select"));
    document.querySelector("#instructions-button").addEventListener("click", () => this.showScreen("instructions-screen"));
    document.querySelector("#exit-button").addEventListener("click", () => this.showScreen("exit-screen"));
    document.querySelector("#back-to-menu").addEventListener("click", () => this.showScreen("main-menu"));
    document.querySelector("#back-from-instructions").addEventListener("click", () => this.showScreen("main-menu"));
    document.querySelector("#back-from-exit").addEventListener("click", () => this.showScreen("main-menu"));
    document.querySelectorAll(".level-list [data-level]").forEach((button) => {
      button.addEventListener("click", () => this.startLevel(Number(button.dataset.level) - 1));
    });
    document.querySelectorAll("[data-action='rotate-counterclockwise']").forEach((button) => {
      button.addEventListener("click", () => this.rotateSelected(-1));
    });
    document.querySelectorAll("[data-action='rotate-clockwise']").forEach((button) => {
      button.addEventListener("click", () => this.rotateSelected(1));
    });
    document.querySelectorAll("[data-action='micrometer-counterclockwise']").forEach((button) => {
      button.addEventListener("click", () => this.rotateSelected(-1, FINE_STEP));
    });
    document.querySelectorAll("[data-action='micrometer-clockwise']").forEach((button) => {
      button.addEventListener("click", () => this.rotateSelected(1, FINE_STEP));
    });
    document.querySelector("#release-button").addEventListener("click", () => this.releaseMarble());
    document.querySelector("#pause-button").addEventListener("click", () => this.pause());
    document.querySelector("#restart-button").addEventListener("click", () => this.restart());
    document.querySelector("#resume-button").addEventListener("click", () => this.resume());
    document.querySelector("#pause-restart-button").addEventListener("click", () => {
      this.closeDialog("pause-dialog");
      this.restart();
    });
    document.querySelector("#retry-button").addEventListener("click", () => {
      this.closeDialog("game-over-dialog");
      this.restart();
    });
    document.querySelectorAll("#completion-menu-button, #game-over-menu-button, #victory-menu-button")
      .forEach((button) => button.addEventListener("click", () => {
        this.closeAllDialogs();
        this.showScreen("main-menu");
      }));
    document.querySelector("#next-level-button").addEventListener("click", () => {
      this.closeDialog("completion-dialog");
      this.startLevel(this.levelIndex + 1);
    });
    this.canvas.addEventListener("pointerdown", (event) => this.beginCanvasDrag(event));
    this.canvas.addEventListener("pointermove", (event) => this.moveCanvasDrag(event));
    this.canvas.addEventListener("pointerup", () => this.endCanvasDrag());
    this.canvas.addEventListener("pointercancel", () => this.endCanvasDrag());
    document.addEventListener("keydown", (event) => this.onKeyDown(event));
  }

  onKeyDown(event) {
    if (this.state === "menu" || this.anyDialogOpen()) return;
    if (event.key.toLowerCase() === "a" || event.key === "ArrowLeft") {
      event.preventDefault();
      this.rotateSelected(-1);
    } else if (event.key.toLowerCase() === "d" || event.key === "ArrowRight") {
      event.preventDefault();
      this.rotateSelected(1);
    } else if (event.code === "Space") {
      event.preventDefault();
      this.releaseMarble();
    } else if (event.key.toLowerCase() === "r") {
      this.restart();
    } else if (event.key === "Escape") {
      this.pause();
    }
  }

  anyDialogOpen() {
    return Array.from(document.querySelectorAll("dialog")).some((dialog) => dialog.open);
  }

  openDialog(id) {
    const dialog = document.getElementById(id);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  closeDialog(id) {
    const dialog = document.getElementById(id);
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  closeAllDialogs() {
    document.querySelectorAll("dialog[open]").forEach((dialog) => {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    });
  }

  showScreen(id) {
    ["main-menu", "instructions-screen", "level-select", "exit-screen", "game-screen"].forEach((screenId) => {
      document.getElementById(screenId).hidden = screenId !== id;
    });
    if (id === "main-menu") {
      this.state = "menu";
      this.updateMenuProgress();
    } else if (id === "level-select") {
      this.state = "menu";
      this.renderLevelList();
    } else if (id === "instructions-screen" || id === "exit-screen") {
      this.state = "menu";
    }
  }

  startLevel(index) {
    if (index < 0 || index >= this.progress.unlocked) return;
    this.closeAllDialogs();
    this.levelIndex = index;
    const level = LEVELS[index];
    this.mechanisms = [
      ...level.bridges.map((bridge) => new Mechanism({
        ...bridge,
        from: level.route.find((step) => step.id === bridge.id).from,
        to: level.route.find((step) => step.id === bridge.id).to
      }, "bridge")),
      ...level.gears.map((gear) => new Mechanism(gear, "gear"))
    ];
    this.selectedId = this.mechanisms[0].id;
    this.marble = null;
    this.draftStatusKey = null;
    document.querySelector("#draft-status").hidden = true;
    this.elapsed = 0;
    this.moves = 0;
    this.state = "calibrating";
    document.querySelector("#level-title").textContent = level.title;
    document.querySelector("#stage-caption").textContent = "Align every bridge and synchronize the coupled gears.";
    this.status.textContent = `${level.title}: calibrate the route before releasing the marble.`;
    this.showScreen("game-screen");
    this.renderMechanismList();
    this.updateHud();
    this.updateCalibrationStatus();
  }

  restart() {
    if (this.state === "menu") return;
    this.startLevel(this.levelIndex);
  }

  getSelectedMechanism() {
    return this.mechanisms.find((mechanism) => mechanism.id === this.selectedId);
  }

  selectMechanism(id) {
    const mechanism = this.mechanisms.find((item) => item.id === id);
    if (!mechanism) return;
    this.selectedId = id;
    this.renderMechanismList();
    this.updateHud();
    this.updateCalibrationStatus();
  }

  rotateSelected(direction, increment = STEP) {
    const mechanism = this.getSelectedMechanism();
    if (!mechanism || this.state === "playing" || this.state === "complete" || this.state === "failed") return;
    const rotated = mechanism.rotate(direction, increment);
    if (rotated) {
      this.moves += 1;
    } else {
      this.status.textContent = "Mechanical stop reached. Reverse rotation to move away from the limit.";
      document.querySelector("#stage-caption").textContent = "Mechanical stop reached · reverse rotation to continue.";
    }
    this.renderMechanismList();
    this.updateHud();
    if (rotated) this.updateCalibrationStatus();
  }

  updateCalibrationStatus() {
    if (this.allCalibrated()) {
      document.querySelector("#stage-caption").textContent = "All mechanisms aligned. Release the marble!";
      this.status.textContent = "Safe route calibrated. Release the marble when ready.";
      return;
    }

    const selected = this.getSelectedMechanism();
    const remaining = this.mechanisms.filter((mechanism) => !mechanism.isCalibrated()).length;
    const detail = selected && !selected.isCalibrated()
      ? document.querySelector("#calibration-feedback").textContent
      : `${remaining} mechanism${remaining === 1 ? "" : "s"} still need alignment`;
    document.querySelector("#stage-caption").textContent = `Calibration required · ${detail}`;
    this.status.textContent = detail;
  }

  allCalibrated() {
    return this.mechanisms.every((mechanism) => mechanism.isCalibrated());
  }

  releaseMarble() {
    if (this.state === "playing" || this.state === "complete" || this.state === "failed") return;
    if (!this.allCalibrated()) {
      this.status.textContent = "The route is not safe yet. Calibrate every bridge and synchronize the gears first.";
      return;
    }
    const start = LEVELS[this.levelIndex].route[0].from;
    this.marble = new Marble(start[0] + 24, start[1] - 12);
    this.state = "playing";
    this.status.textContent = "Marble released. Watch it roll through the chamber.";
    document.querySelector("#stage-caption").textContent = "Marble in motion — the route is holding.";
    this.updateDraftStatus(this.draftSystem.getEffect(this.marble, this.elapsed, this.getSegments()));
    this.updateHud();
  }

  getSegments() {
    const segments = [];
    for (const step of LEVELS[this.levelIndex].route) {
      if (step.id) {
        const bridge = this.mechanisms.find((mechanism) => mechanism.id === step.id);
        const [from, to] = bridge.endpoints();
        segments.push([from[0], from[1], to[0], to[1]]);
      } else {
        segments.push([step.from[0], step.from[1], step.to[0], step.to[1]]);
      }
    }
    return segments;
  }

  updateDraftStatus(effect) {
    const indicator = document.querySelector("#draft-status");
    if (effect.statusKey === this.draftStatusKey && !indicator.hidden) return;
    this.draftStatusKey = effect.statusKey;
    indicator.hidden = false;
    indicator.className = `draft-status is-${effect.statusKey}`;
    indicator.textContent = effect.statusText;
  }

  beginCanvasDrag(event) {
    if (this.state === "playing" || this.state === "menu") return;
    const point = this.canvasPoint(event);
    const mechanism = this.mechanismAt(point.x, point.y);
    if (!mechanism) return;
    this.selectMechanism(mechanism.id);
    this.dragMechanism = mechanism;
    this.dragStartAngle = Math.atan2(point.y - mechanism.y, point.x - mechanism.x);
    this.dragStartMechanismAngle = mechanism.angle;
    this.canvas.setPointerCapture(event.pointerId);
  }

  moveCanvasDrag(event) {
    if (!this.dragMechanism || this.state === "playing") return;
    const point = this.canvasPoint(event);
    const mechanism = this.dragMechanism;
    const pointerAngle = Math.atan2(point.y - mechanism.y, point.x - mechanism.x);
    let pointerDelta = pointerAngle - this.dragStartAngle;
    while (pointerDelta > Math.PI) pointerDelta -= Math.PI * 2;
    while (pointerDelta < -Math.PI) pointerDelta += Math.PI * 2;
    let adjustment = this.dragStartMechanismAngle + pointerDelta - mechanism.angle;
    while (adjustment > Math.PI) adjustment -= Math.PI * 2;
    while (adjustment < -Math.PI) adjustment += Math.PI * 2;
    const snapped = Math.round(adjustment / STEP);
    if (snapped) {
      const rotated = mechanism.rotate(snapped);
      if (rotated) this.moves += Math.abs(snapped);
      else {
        this.status.textContent = "Mechanical stop reached. Reverse rotation to move away from the limit.";
        document.querySelector("#stage-caption").textContent = "Mechanical stop reached · reverse rotation to continue.";
      }
      this.renderMechanismList();
      this.updateHud();
      if (rotated) this.updateCalibrationStatus();
    }
  }

  endCanvasDrag() {
    this.dragMechanism = null;
    this.dragStartAngle = NaN;
    this.dragStartMechanismAngle = NaN;
  }

  canvasPoint(event) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * WIDTH / rect.width,
      y: (event.clientY - rect.top) * HEIGHT / rect.height
    };
  }

  mechanismAt(x, y) {
    let nearest = null;
    let nearestDistance = Infinity;
    for (const mechanism of this.mechanisms) {
      let distance;
      if (mechanism.type === "gear") {
        distance = Math.hypot(x - mechanism.x, y - mechanism.y);
      } else {
        const [from, to] = mechanism.endpoints();
        const dx = to[0] - from[0];
        const dy = to[1] - from[1];
        const projection = Math.max(0, Math.min(1,
          ((x - from[0]) * dx + (y - from[1]) * dy) / (dx * dx + dy * dy)
        ));
        distance = Math.hypot(x - from[0] - projection * dx, y - from[1] - projection * dy);
      }
      const threshold = mechanism.type === "gear" ? 48 : 34;
      if (distance < threshold && distance < nearestDistance) {
        nearest = mechanism;
        nearestDistance = distance;
      }
    }
    return nearest;
  }

  update(dt) {
    for (const mechanism of this.mechanisms) {
      if (mechanism.gearTrain) mechanism.gearTrain.update(dt);
    }
    if (this.state !== "playing" || !this.marble) return;
    this.elapsed += dt;
    const segments = this.getSegments();
    const draftEffect = this.draftSystem.getEffect(this.marble, this.elapsed, segments);
    this.updateDraftStatus(draftEffect);
    this.marble.update(dt, segments, draftEffect.acceleration);
    const last = LEVELS[this.levelIndex].route[LEVELS[this.levelIndex].route.length - 1].to;
    if (this.marble.x >= last[0] - 4 && Math.abs(this.marble.y - last[1] + this.marble.radius) < 70) {
      this.completeLevel();
    } else if (this.marble.y > HEIGHT + 30 || this.marble.x > WIDTH + 30 || this.marble.x < -30) {
      this.failLevel();
    }
    this.updateHud();
  }

  completeLevel() {
    this.state = "complete";
    document.querySelector("#draft-status").hidden = true;
    const score = Math.max(100, 1000 - Math.floor(this.elapsed * 5) - this.moves * 8);
    const key = String(this.levelIndex + 1);
    this.progress.bestScores[key] = Math.max(this.progress.bestScores[key] || 0, score);
    this.progress.unlocked = Math.max(this.progress.unlocked, Math.min(LEVELS.length, this.levelIndex + 2));
    this.saveProgress();
    this.renderLevelList();
    this.updateMenuProgress();
    document.querySelector("#stage-caption").textContent = "The marble reached its destination.";
    document.querySelector("#completion-summary").textContent =
      `Chamber cleared in ${this.formatTime(this.elapsed)} with a score of ${score}.`;
    const nextButton = document.querySelector("#next-level-button");
    nextButton.hidden = this.levelIndex === LEVELS.length - 1;
    document.querySelector("#completion-menu-button").focus();
    this.status.textContent = `${LEVELS[this.levelIndex].title} complete. Best score: ${this.progress.bestScores[key]}.`;
    this.openDialog("completion-dialog");
  }

  failLevel() {
    this.state = "failed";
    document.querySelector("#draft-status").hidden = true;
    document.querySelector("#stage-caption").textContent = "The marble left the safe route.";
    document.querySelector("#game-over-summary").textContent =
      "The marble left the safe route. Realign the mechanisms and try again.";
    this.status.textContent = "The marble missed the route. Restart the chamber to try again.";
    this.openDialog("game-over-dialog");
  }

  pause() {
    if (this.state !== "playing" && this.state !== "calibrating") return;
    this.pausedState = this.state;
    this.state = "paused";
    this.openDialog("pause-dialog");
  }

  resume() {
    this.closeDialog("pause-dialog");
    this.state = this.pausedState || "calibrating";
    this.lastTime = performance.now();
  }

  formatTime(seconds) {
    const total = Math.floor(seconds);
    return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  }

  updateHud() {
    const calibrationCount = this.mechanisms.filter((item) => item.isCalibrated()).length;
    const bridgeCount = this.mechanisms.filter((item) => item.type === "bridge").length;
    const calibratedBridges = this.mechanisms.filter((item) => item.type === "bridge" && item.isCalibrated()).length;
    const gearCount = this.mechanisms.filter((item) => item.type === "gear").length;
    const syncedGears = this.mechanisms.filter((item) => item.type === "gear" && item.isCalibrated()).length;
    const score = this.marble ? Math.max(0, 1000 - Math.floor(this.elapsed * 5) - this.moves * 8) : "—";
    document.querySelector("#phase-value").textContent =
      this.state === "playing" ? "In motion" : this.state === "complete" ? "Complete" :
        this.state === "failed" ? "Missed route" : "Calibration";
    document.querySelector("#score-value").textContent = String(score);
    document.querySelector("#timer-value").textContent = this.formatTime(this.elapsed);
    document.querySelector("#marble-status").textContent =
      this.marble ? (this.state === "playing" ? "Rolling" : this.state === "complete" ? "Home" :
        this.state === "failed" ? "Lost" : "Ready") : "Waiting";
    document.querySelector("#calibration-progress").textContent =
      `${this.mechanisms.length ? Math.round(calibrationCount / this.mechanisms.length * 100) : 100}%`;
    document.querySelector("#gear-status").textContent =
      gearCount ? `${syncedGears}/${gearCount} synced` : "No gears";
    const selected = this.getSelectedMechanism();
    document.querySelector("#selected-mechanism-name").textContent = selected ? selected.name : "—";
    const canAdjust = !["playing", "complete", "failed"].includes(this.state);
    document.querySelectorAll("[data-action^='rotate-'], [data-action^='micrometer-']").forEach((button) => {
      button.disabled = !canAdjust;
    });
    document.querySelectorAll(".mechanism-chip").forEach((button) => {
      button.disabled = !canAdjust;
    });
    document.querySelectorAll(".screw-thimble").forEach((thimble) => {
      const direction = Number(thimble.dataset.direction);
      const angle = selected ? selected.angle * 180 / Math.PI * direction : 0;
      thimble.style.transform = `rotate(${angle.toFixed(1)}deg)`;
    });
    const reading = selected ? selected.calibrationError() * 180 / Math.PI : 0;
    const displayReading = Math.abs(reading) < 0.05 ? 0 : reading;
    const calibrated = selected && selected.isCalibrated();
    document.querySelector("#micrometer-value").textContent =
      `${displayReading > 0 ? "+" : ""}${displayReading.toFixed(1)}°`;
    const feedback = document.querySelector("#calibration-feedback");
    feedback.className = `calibration-feedback ${calibrated ? "is-calibrated" : "needs-adjustment"}`;
    feedback.textContent = calibrated
      ? `${selected.name} calibrated`
      : `Turn ${reading > 0 ? "counterclockwise" : "clockwise"} ${Math.abs(reading).toFixed(1)}° to align`;
    const ringAlignment = document.querySelector("#ring-alignment");
    const rings = selected && selected.gearTrain ? selected.gearTrain.rings : [];
    ringAlignment.hidden = !rings.length;
    if (rings.length) {
      const aligned = rings.filter((ring) => ring.isAligned()).length;
      ringAlignment.textContent = `Puzzle rings ${aligned}/${rings.length} aligned`;
      ringAlignment.className = `ring-alignment ${aligned === rings.length ? "is-aligned" : "needs-alignment"}`;
    }
    document.querySelector("#release-button").disabled = !this.allCalibrated() || !canAdjust;
  }

  renderMechanismList() {
    const list = document.querySelector("#mechanism-list");
    const focusedId = document.activeElement && document.activeElement.dataset.mechanismId;
    list.replaceChildren();
    for (const mechanism of this.mechanisms) {
      const calibrated = mechanism.isCalibrated();
      const button = document.createElement("button");
      button.type = "button";
      button.className = `mechanism-chip${calibrated ? " is-calibrated" : ""}`;
      button.dataset.mechanismId = mechanism.id;
      button.disabled = ["playing", "complete", "failed"].includes(this.state);
      button.setAttribute("aria-pressed", String(mechanism.id === this.selectedId));
      const alignmentState = mechanism.type === "bridge"
        ? calibrated ? "safe alignment" : "unsafe alignment"
        : calibrated ? "synchronized" : "needs calibration";
      button.setAttribute("aria-label", `${mechanism.name}, ${alignmentState}`);
      button.textContent = `${mechanism.name}${calibrated ? " ✓" : ""}`;
      button.addEventListener("click", () => this.selectMechanism(mechanism.id));
      list.append(button);
    }
    if (focusedId) {
      const focusedButton = list.querySelector(`[data-mechanism-id="${focusedId}"]`);
      if (focusedButton) focusedButton.focus();
    }
  }

  renderLevelList() {
    document.querySelectorAll(".level-list [data-level]").forEach((button) => {
      const level = Number(button.dataset.level);
      button.disabled = level > this.progress.unlocked;
      const score = this.progress.bestScores[String(level)];
      const lock = button.querySelector(".level-lock");
      if (score) {
        lock.textContent = `BEST ${score}`;
        lock.setAttribute("aria-label", `Best score ${score}`);
      } else {
        lock.textContent = "";
        lock.removeAttribute("aria-label");
      }
    });
  }

  updateMenuProgress() {
    const completed = Object.keys(this.progress.bestScores).length;
    document.querySelector("#menu-progress").textContent =
      completed ? `${completed} of ${LEVELS.length} chambers cleared · ${this.progress.unlocked} unlocked` : "Your forge is waiting.";
  }

  frame(time) {
    const dt = this.lastTime ? Math.min((time - this.lastTime) / 1000, 0.032) : 0;
    this.lastTime = time;
    this.animationTime += dt;
    this.updateEmbers(dt);
    this.update(dt);
    this.draw();
    requestAnimationFrame((nextTime) => this.frame(nextTime));
  }

  updateEmbers(dt) {
    for (const ember of this.embers) {
      ember.y -= ember.speed * dt;
      ember.x += Math.sin(this.animationTime * 1.8 + ember.phase) * ember.drift * dt;
      if (ember.y < 172) {
        ember.y = HEIGHT - 28;
        ember.x = (ember.x + 113) % WIDTH;
      }
    }
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    this.drawRoom(ctx);
    if (this.state === "menu") return;
    this.drawGoal(ctx);
    for (const segment of LEVELS[this.levelIndex].route) {
      if (segment.id) {
        const bridge = this.mechanisms.find((item) => item.id === segment.id);
        this.drawBridge(ctx, bridge);
      } else {
        this.drawRail(ctx, segment.from[0], segment.from[1], segment.to[0], segment.to[1], false);
      }
    }
    this.draftSystem.draw(
      ctx,
      this.animationTime,
      this.elapsed,
      this.getSegments(),
      this.marble ? this.marble.radius : 11
    );
    this.drawMechanisms(ctx);
    if (this.marble) this.marble.draw(ctx);
  }

  drawRoom(ctx) {
    const theme = ROOM_THEMES[this.levelIndex] || ROOM_THEMES[0];
    const gradient = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    gradient.addColorStop(0, theme.wall[0]);
    gradient.addColorStop(0.58, theme.wall[1]);
    gradient.addColorStop(1, theme.wall[2]);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.save();
    ctx.strokeStyle = "rgba(215, 173, 104, 0.075)";
    ctx.lineWidth = 1;
    for (let y = 42; y < 300; y += 38) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(WIDTH, y);
      ctx.stroke();
    }
    for (let y = 23; y < 300; y += 76) {
      for (let x = (y % 76 ? 0 : 32); x < WIDTH; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + 38);
        ctx.stroke();
      }
    }
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.42;
    for (const [x1, y, x2] of theme.pipes) this.drawPipe(ctx, x1, y, x2);
    for (const [x, y, radius, rate, material] of theme.gears) {
      this.drawGear(ctx, x, y, radius, this.animationTime * rate, false, false, material);
    }
    ctx.restore();

    for (const [x, y, width, height, phase] of theme.furnaces) {
      this.drawFurnace(ctx, x, y, width, height, phase);
    }
    for (const [x, y, scale, phase, direction] of theme.bellows) {
      this.drawBellows(ctx, x, y, scale, phase, direction);
    }

    ctx.save();
    ctx.fillStyle = "#342920";
    ctx.fillRect(0, 0, 16, HEIGHT);
    ctx.fillRect(WIDTH - 16, 0, 16, HEIGHT);
    ctx.fillStyle = "rgba(215, 173, 104, 0.15)";
    ctx.fillRect(16, 0, 2, HEIGHT);
    ctx.fillRect(WIDTH - 18, 0, 2, HEIGHT);
    ctx.fillStyle = "#3b2b20";
    ctx.fillRect(16, HEIGHT - 23, WIDTH - 32, 23);
    ctx.fillStyle = "rgba(215, 173, 104, 0.28)";
    ctx.fillRect(16, HEIGHT - 24, WIDTH - 32, 1);

    this.drawCharcoal(ctx, 218, 519, 1);
    this.drawCharcoal(ctx, 739, 520, 0.8);
    this.drawEmbers(ctx);
    ctx.restore();

    ctx.fillStyle = "rgba(234, 217, 197, 0.35)";
    ctx.font = "11px Segoe UI, sans-serif";
    ctx.letterSpacing = "2px";
    ctx.fillText(theme.label, 30, 30);
  }

  drawPipe(ctx, x1, y, x2) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2, y);
    ctx.strokeStyle = "#171b1c";
    ctx.lineWidth = 13;
    ctx.stroke();
    ctx.strokeStyle = "#51595a";
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.strokeStyle = "rgba(203, 164, 103, 0.72)";
    ctx.lineWidth = 2;
    ctx.stroke();
    for (const x of [x1 + 18, x2 - 18]) {
      ctx.fillStyle = "#b47d4e";
      ctx.fillRect(x - 4, y - 9, 8, 18);
      ctx.fillStyle = "#e0b56d";
      ctx.fillRect(x - 1, y - 8, 2, 16);
    }
    ctx.restore();
  }

  drawFurnace(ctx, x, y, width, height, phase) {
    const time = this.animationTime + phase;
    const centerX = x + width / 2;
    const chimneyWidth = width * 0.32;
    const openingX = x + width * 0.19;
    const openingY = y + height * 0.32;
    const openingWidth = width * 0.62;
    const openingHeight = height * 0.48;
    const flicker = 0.88 + Math.sin(time * 8) * 0.08 + Math.sin(time * 13.7) * 0.04;

    ctx.save();
    ctx.fillStyle = "rgba(0, 0, 0, 0.34)";
    ctx.fillRect(x + 7, y + height - 2, width, 16);

    ctx.fillStyle = "#222829";
    ctx.fillRect(centerX - chimneyWidth / 2, y - 28, chimneyWidth, 45);
    ctx.fillStyle = "#465052";
    ctx.fillRect(centerX - chimneyWidth / 2 + 5, y - 24, chimneyWidth - 10, 37);
    ctx.fillStyle = "#202526";
    ctx.fillRect(centerX - chimneyWidth / 2 - 5, y - 30, chimneyWidth + 10, 7);
    ctx.fillStyle = "#a77649";
    ctx.fillRect(centerX - chimneyWidth / 2 - 2, y + 6, chimneyWidth + 4, 5);

    const metal = ctx.createLinearGradient(x, y, x + width, y + height);
    metal.addColorStop(0, "#4a4b44");
    metal.addColorStop(0.45, "#282d2e");
    metal.addColorStop(1, "#171c1d");
    ctx.fillStyle = metal;
    ctx.strokeStyle = "#aa7749";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(221, 184, 123, 0.22)";
    ctx.fillRect(x + 7, y + 8, width - 14, 3);
    ctx.fillStyle = "#191e1f";
    ctx.fillRect(x + 7, y + height - 10, width - 14, 8);

    for (const [boltX, boltY] of [
      [x + 8, y + 10], [x + width - 8, y + 10],
      [x + 8, y + height - 17], [x + width - 8, y + height - 17]
    ]) {
      ctx.fillStyle = "#c18a57";
      ctx.beginPath();
      ctx.arc(boltX, boltY, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#543c2b";
      ctx.fillRect(boltX - 1, boltY - 0.5, 2, 1);
    }

    const glowRadius = openingWidth * flicker;
    const glow = ctx.createRadialGradient(
      centerX, openingY + openingHeight * 0.68, 2,
      centerX, openingY + openingHeight * 0.68, glowRadius
    );
    glow.addColorStop(0, "rgba(255, 190, 80, 0.72)");
    glow.addColorStop(0.42, "rgba(238, 92, 28, 0.32)");
    glow.addColorStop(1, "rgba(214, 64, 18, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x - 10, y + 10, width + 20, height);

    ctx.fillStyle = "#140f0d";
    ctx.strokeStyle = "#895d3e";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(openingX, openingY + openingHeight);
    ctx.lineTo(openingX, openingY + 13);
    ctx.quadraticCurveTo(openingX, openingY, centerX, openingY);
    ctx.quadraticCurveTo(openingX + openingWidth, openingY, openingX + openingWidth, openingY + 13);
    ctx.lineTo(openingX + openingWidth, openingY + openingHeight);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const coalY = openingY + openingHeight - 8;
    ctx.fillStyle = "#211813";
    for (let index = 0; index < 5; index += 1) {
      const coalX = openingX + 8 + index * (openingWidth - 16) / 4;
      ctx.beginPath();
      ctx.ellipse(coalX, coalY + (index % 2) * 2, 5, 3, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
    this.drawFlame(ctx, centerX - openingWidth * 0.2, coalY + 2, openingHeight * 0.62, time, 0.3);
    this.drawFlame(ctx, centerX + openingWidth * 0.1, coalY + 2, openingHeight * 0.8, time, 1.7);
    this.drawFlame(ctx, centerX + openingWidth * 0.25, coalY + 2, openingHeight * 0.53, time, 2.8);
    ctx.restore();
  }

  drawFlame(ctx, x, baseY, size, time, phase) {
    const sway = Math.sin(time * 7 + phase) * size * 0.11;
    const height = size * (0.72 + (Math.sin(time * 11 + phase) + 1) * 0.12);
    const width = size * 0.36;
    const flame = ctx.createLinearGradient(x, baseY - height, x, baseY);
    flame.addColorStop(0, "#ffe8a0");
    flame.addColorStop(0.28, "#ffb43f");
    flame.addColorStop(1, "#db451c");
    ctx.fillStyle = flame;
    ctx.beginPath();
    ctx.moveTo(x - width * 0.45, baseY);
    ctx.bezierCurveTo(x - width * 0.68, baseY - height * 0.34, x - width * 0.04 + sway, baseY - height * 0.54, x + sway, baseY - height);
    ctx.bezierCurveTo(x + width * 0.1 + sway, baseY - height * 0.55, x + width * 0.74, baseY - height * 0.42, x + width * 0.48, baseY);
    ctx.closePath();
    ctx.fill();
  }

  drawBellows(ctx, x, y, scale, phase, direction) {
    const time = this.animationTime + phase;
    const compression = 0.82 + (Math.sin(time * 2.7) + 1) * 0.08;
    const height = 31 * scale;
    const bodyStart = 12 * scale;
    const bodyEnd = bodyStart + 48 * scale * compression;
    const baseY = height + 10 * scale;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(direction, 1);
    ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
    ctx.fillRect(0, baseY, 82 * scale, 5 * scale);

    ctx.fillStyle = "#252b2c";
    ctx.fillRect(3 * scale, 2 * scale, 7 * scale, baseY);
    ctx.fillStyle = "#a57549";
    ctx.fillRect(1 * scale, baseY - 2 * scale, 12 * scale, 4 * scale);
    ctx.beginPath();
    ctx.arc(6.5 * scale, baseY + 4 * scale, 4 * scale, 0, Math.PI * 2);
    ctx.fillStyle = "#c18a57";
    ctx.fill();

    const leather = ctx.createLinearGradient(0, y, 0, height);
    leather.addColorStop(0, "#976340");
    leather.addColorStop(0.5, "#5c3a28");
    leather.addColorStop(1, "#38271d");
    ctx.fillStyle = leather;
    ctx.strokeStyle = "#c18a57";
    ctx.lineWidth = 1.6 * scale;
    ctx.beginPath();
    ctx.moveTo(bodyStart, 4 * scale);
    ctx.lineTo(bodyStart + 9 * scale, 0);
    ctx.lineTo(bodyStart + 19 * scale, 4 * scale);
    ctx.lineTo(bodyStart + 29 * scale, 0);
    ctx.lineTo(bodyEnd, 4 * scale);
    ctx.lineTo(bodyEnd, height - 4 * scale);
    ctx.lineTo(bodyStart + 29 * scale, height);
    ctx.lineTo(bodyStart + 19 * scale, height - 4 * scale);
    ctx.lineTo(bodyStart + 9 * scale, height);
    ctx.lineTo(bodyStart, height - 4 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(225, 175, 112, 0.5)";
    ctx.lineWidth = 1 * scale;
    for (let fold = 1; fold <= 3; fold += 1) {
      const foldX = bodyStart + fold * 8 * scale;
      ctx.beginPath();
      ctx.moveTo(foldX, 4 * scale);
      ctx.lineTo(foldX + 4 * scale, height / 2);
      ctx.lineTo(foldX, height - 4 * scale);
      ctx.stroke();
    }

    ctx.fillStyle = "#343b3c";
    ctx.fillRect(bodyEnd - 2 * scale, 1 * scale, 7 * scale, height - 2 * scale);
    ctx.fillStyle = "#bf8b55";
    ctx.fillRect(bodyEnd + 4 * scale, height * 0.42, 17 * scale, 4 * scale);
    ctx.fillStyle = "#d9ad6c";
    ctx.fillRect(bodyEnd + 16 * scale, height * 0.36, 3 * scale, 16 * scale);
    ctx.restore();
  }

  drawCharcoal(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
    ctx.beginPath();
    ctx.ellipse(0, 5, 78, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    const coals = [
      [-55, -4, 17, 9], [-34, -9, 20, 12], [-9, -5, 18, 10],
      [13, -11, 20, 13], [40, -6, 21, 11], [58, -2, 14, 8],
      [-22, -18, 13, 9], [24, -21, 15, 10], [0, -21, 12, 9]
    ];
    coals.forEach(([cx, cy, rx, ry], index) => {
      ctx.fillStyle = ["#17191a", "#252727", "#302a23"][index % 3];
      ctx.strokeStyle = "rgba(183, 132, 81, 0.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, (index % 3 - 1) * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "rgba(210, 117, 49, 0.28)";
      ctx.fillRect(cx - 3, cy - 3, 5, 1.5);
    });
    ctx.restore();
  }

  drawEmbers(ctx) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const ember of this.embers) {
      const pulse = 0.45 + (Math.sin(this.animationTime * 5 + ember.phase) + 1) * 0.25;
      ctx.globalAlpha = pulse;
      ctx.fillStyle = ember.phase % 2 > 1 ? "#ffb34f" : "#e97732";
      ctx.shadowColor = "#f4772c";
      ctx.shadowBlur = 7;
      ctx.beginPath();
      ctx.arc(ember.x, ember.y, ember.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawRail(ctx, x1, y1, x2, y2, selected, bridgeSafe = null) {
    ctx.save();
    const defaultAccent = selected ? "#e4b46e" : "#a6764c";
    const accent = bridgeSafe ? selected ? "#d3e2b9" : "#9eaf82" : defaultAccent;
    const endAccent = bridgeSafe ? "#b9d39b" : "#d5a666";
    const dx = x2 - x1;
    const dy = y2 - y1;
    const length = Math.hypot(dx, dy);
    const tangentX = dx / length;
    const tangentY = dy / length;
    const normalX = tangentY;
    const normalY = -tangentX;
    const supports = Math.floor(length / 105);
    for (let index = 1; index <= supports; index += 1) {
      const ratio = index / (supports + 1);
      const px = x1 + dx * ratio;
      const py = y1 + dy * ratio;
      const footX = px - normalX * 28;
      const footY = py - normalY * 28;
      ctx.lineCap = "square";
      ctx.beginPath();
      ctx.moveTo(px - normalX * 7, py - normalY * 7);
      ctx.lineTo(footX, footY);
      ctx.strokeStyle = "#181c1d";
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.strokeStyle = "#626a69";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(footX - tangentX * 10, footY - tangentY * 10);
      ctx.lineTo(footX + tangentX * 10, footY + tangentY * 10);
      ctx.strokeStyle = "#252b2c";
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.fillStyle = "#c18a57";
      ctx.beginPath();
      ctx.arc(footX, footY, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1 + 6);
    ctx.lineTo(x2, y2 + 6);
    ctx.strokeStyle = "rgba(0, 0, 0, 0.42)";
    ctx.lineWidth = 18;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = selected ? "#727b7a" : "#343b3c";
    ctx.lineWidth = 16;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x1 + normalX * 3, y1 + normalY * 3);
    ctx.lineTo(x2 + normalX * 3, y2 + normalY * 3);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x1 + normalX * 5, y1 + normalY * 5);
    ctx.lineTo(x2 + normalX * 5, y2 + normalY * 5);
    ctx.strokeStyle = "rgba(191, 197, 190, 0.7)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = endAccent;
    for (const [x, y] of [[x1, y1], [x2, y2]]) {
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#715038";
      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#d7ad68";
    }
    ctx.restore();
  }

  drawBridge(ctx, bridge) {
    const selected = this.selectedId === bridge.id;
    const bridgeSafe = bridge.isCalibrated();
    const pinColor = bridgeSafe
      ? selected ? "#d3e2b9" : "#9eaf82"
      : selected ? "#f0c77e" : "#bd8053";
    const [from, to] = bridge.endpoints();
    this.drawRail(ctx, from[0], from[1], to[0], to[1], selected, bridgeSafe);
    ctx.save();
    ctx.translate(bridge.x, bridge.y);
    ctx.rotate(bridge.angle);
    ctx.fillStyle = pinColor;
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    this.drawSelectionTag(ctx, bridge.x, bridge.y - 24, bridge.name.replace("Bridge ", "B"));
  }

  drawSelectionTag(ctx, x, y, text) {
    ctx.save();
    ctx.font = "bold 9px Segoe UI, sans-serif";
    const width = ctx.measureText(text).width + 13;
    ctx.fillStyle = this.selectedId === text ? "rgba(215,173,104,0.3)" : "rgba(17,14,12,0.78)";
    ctx.fillStyle = "rgba(17,14,12,0.78)";
    ctx.beginPath();
    ctx.roundRect(x - width / 2, y - 9, width, 18, 3);
    ctx.fill();
    ctx.strokeStyle = "rgba(215,173,104,0.4)";
    ctx.stroke();
    ctx.fillStyle = "#e3c28d";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  drawGoal(ctx) {
    const last = LEVELS[this.levelIndex].route[LEVELS[this.levelIndex].route.length - 1].to;
    const x = last[0] - 16;
    const y = last[1] - 35;
    ctx.save();
    ctx.strokeStyle = "rgba(142, 164, 120, 0.75)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(142, 164, 120, 0.3)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, 27, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#adc096";
    ctx.font = "bold 9px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("HOME", x, y + 3);
    ctx.restore();
  }

  drawMechanisms(ctx) {
    for (const mechanism of this.mechanisms) {
      if (mechanism.type === "gear") this.drawGearPair(ctx, mechanism);
    }
  }

  drawGearPair(ctx, mechanism) {
    const selected = this.selectedId === mechanism.id;
    const calibrated = mechanism.isCalibrated();
    for (const ring of mechanism.gearTrain.rings) {
      this.drawPuzzleRing(ctx, ring, selected);
    }
    for (const gear of mechanism.gearTrain.gears) {
      this.drawGear(ctx, gear.x, gear.y, gear.radius, gear.renderAngle, selected, calibrated, gear.material, gear.teeth);
    }
    ctx.save();
    ctx.fillStyle = selected ? "#f1cc86" : "#c6975e";
    ctx.font = "bold 9px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(mechanism.name.toUpperCase(), mechanism.x, mechanism.y + 42);
    if (selected) {
      ctx.strokeStyle = "rgba(215, 173, 104, 0.55)";
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.arc(mechanism.x, mechanism.y, 54, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawPuzzleRing(ctx, ring, selected) {
    const aligned = ring.isAligned();
    const edge = ring.material === "iron" ? "#aeb8b6" : "#dfa164";
    ctx.save();
    ctx.translate(ring.x, ring.y);
    ctx.strokeStyle = aligned ? "#b9d39b" : edge;
    ctx.lineWidth = selected ? 2.5 : 1.8;
    ctx.globalAlpha = aligned ? 0.92 : 0.74;
    ctx.beginPath();
    ctx.arc(0, 0, ring.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.rotate(ring.renderAngle);
    for (let tick = 0; tick < 12; tick += 1) {
      const angle = tick / 12 * Math.PI * 2;
      const innerRadius = ring.radius - (tick % 3 === 0 ? 6 : 3);
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * innerRadius, Math.sin(angle) * innerRadius);
      ctx.lineTo(Math.cos(angle) * (ring.radius + 1), Math.sin(angle) * (ring.radius + 1));
      ctx.stroke();
    }
    ctx.strokeStyle = aligned ? "#c5e0a7" : "#f1cc86";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(ring.radius - 8, 0);
    ctx.lineTo(ring.radius + 2, 0);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(ring.x, ring.y);
    ctx.rotate(ring.targetAngle);
    ctx.strokeStyle = "#f4e3bf";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ring.radius - 2, -3);
    ctx.lineTo(ring.radius + 3, 0);
    ctx.lineTo(ring.radius - 2, 3);
    ctx.stroke();
    ctx.restore();
  }

  drawGear(ctx, x, y, radius, phase, selected, calibrated, material, teeth = 12) {
    const palette = material === "iron"
      ? { body: "#4b5558", edge: "#aeb8b6", hub: "#222a2c", hubEdge: "#879493" }
      : { body: "#9b6036", edge: "#dfa164", hub: "#42291d", hubEdge: "#c18a57" };
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(phase);
    ctx.shadowColor = selected ? "rgba(215, 173, 104, 0.34)" : "transparent";
    ctx.shadowBlur = selected ? 13 : 0;
    ctx.beginPath();
    for (let point = 0; point < teeth * 4; point += 1) {
      const angle = point / (teeth * 4) * Math.PI * 2;
      const radiusAtPoint = point % 4 === 0 || point % 4 === 1 ? radius : radius - 5;
      const px = Math.cos(angle) * radiusAtPoint;
      const py = Math.sin(angle) * radiusAtPoint;
      if (point === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = palette.body;
    ctx.fill();
    ctx.strokeStyle = selected ? "#f0ce8c" : palette.edge;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.55, 0, Math.PI * 2);
    ctx.fillStyle = palette.hub;
    ctx.fill();
    ctx.strokeStyle = palette.hubEdge;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(radius * 0.43, 0);
    ctx.strokeStyle = calibrated ? "#c4d2a7" : "#e7c386";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#d5b477";
    ctx.fill();
    if (calibrated) {
      ctx.beginPath();
      ctx.arc(0, 0, radius + 3, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(173, 192, 150, 0.8)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.restore();
  }
}

if (!(document.querySelector("#game-canvas") instanceof HTMLCanvasElement)) {
  document.querySelector("#game-status").textContent = "Canvas is unavailable in this browser.";
} else {
  new Game();
}
