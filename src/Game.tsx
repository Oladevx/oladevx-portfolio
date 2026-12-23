import { useCallback, useEffect, useRef, useState } from 'react';
import { PRODUCTS } from './data';
import { CityAudio } from './sound';

type Stage = 'intro' | 'drive' | 'briefing' | 'complete';
type Car = { x: number; y: number; angle: number; speed: number };

const WORLD_W = 2700;
const WORLD_H = 1900;
const ROADS_X = [400, 900, 1400, 1900, 2400];
const ROADS_Y = [340, 800, 1260, 1720];
const ROAD_W = 146;
const POINTS = [
  { x: 400, y: 340, district: 'THE ACADEMY', label: 'VibeCodingCodex' },
  { x: 900, y: 800, district: 'THE CAMPUS', label: 'EduThoram OS' },
  { x: 1400, y: 340, district: 'THE DISTRICT', label: 'ScaleWealth & Nissie' },
  { x: 1900, y: 1260, district: 'THE SANCTUARY', label: 'Manna Holy Bible' },
  { x: 2400, y: 800, district: 'THE CLINIC', label: 'HealthBase' },
  { x: 900, y: 1720, district: 'THE HOUSE', label: 'LUXE LAGOS' },
];

function hash(a: number, b: number, c = 0) {
  const n = Math.sin(a * 127.1 + b * 311.7 + c * 71.3) * 43758.5453;
  return n - Math.floor(n);
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function drawMap(ctx: CanvasRenderingContext2D, time: number) {
  ctx.fillStyle = '#172923';
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);

  // Concrete blocks, rooftop geometry, and windows make the map read as a city.
  const xs = [0, ...ROADS_X, WORLD_W];
  const ys = [0, ...ROADS_Y, WORLD_H];
  for (let ix = 0; ix < xs.length - 1; ix++) {
    for (let iy = 0; iy < ys.length - 1; iy++) {
      const left = xs[ix] + (ix === 0 ? 0 : ROAD_W / 2 + 18);
      const right = xs[ix + 1] - (ix === xs.length - 2 ? 0 : ROAD_W / 2 + 18);
      const top = ys[iy] + (iy === 0 ? 0 : ROAD_W / 2 + 18);
      const bottom = ys[iy + 1] - (iy === ys.length - 2 ? 0 : ROAD_W / 2 + 18);
      const w = right - left;
      const h = bottom - top;
      if (w < 45 || h < 45) continue;
      ctx.fillStyle = (ix + iy) % 3 === 0 ? '#364d40' : '#34423d';
      ctx.fillRect(left, top, w, h);
      ctx.strokeStyle = '#536452';
      ctx.lineWidth = 3;
      ctx.strokeRect(left + 2, top + 2, w - 4, h - 4);
      const cols = Math.max(1, Math.floor(w / 125));
      const rows = Math.max(1, Math.floor(h / 130));
      for (let bx = 0; bx < cols; bx++) {
        for (let by = 0; by < rows; by++) {
          if (hash(ix * 9 + bx, iy * 11 + by) < .18) continue;
          const cellW = w / cols;
          const cellH = h / rows;
          const x = left + bx * cellW + 15;
          const y = top + by * cellH + 15;
          const bw = cellW - 29;
          const bh = cellH - 29;
          const shade = Math.floor(hash(ix + bx, iy + by, 3) * 3);
          const colors = ['#596964', '#6a6c60', '#3c5857'];
          ctx.fillStyle = '#111b20';
          ctx.fillRect(x + 9, y + 12, bw, bh);
          ctx.fillStyle = colors[shade];
          ctx.fillRect(x, y, bw, bh);
          ctx.strokeStyle = '#8b8d78';
          ctx.lineWidth = 3;
          ctx.strokeRect(x + 4, y + 4, bw - 8, bh - 8);
          ctx.fillStyle = '#303c3c';
          ctx.fillRect(x + 16, y + 15, bw - 32, Math.max(8, bh - 30));
          ctx.fillStyle = '#849086';
          ctx.fillRect(x + 24, y + 22, Math.max(8, bw / 4), 9);
          ctx.fillRect(x + 24, y + 39, Math.max(8, bw / 3), 6);
          if (hash(bx + ix, by + iy, 5) > .55) {
            ctx.fillStyle = '#d1a175';
            for (let n = 0; n < 3; n++) ctx.fillRect(x + 12 + n * 17, y + bh - 12, 7, 4);
          }
        }
      }
    }
  }

  ctx.fillStyle = '#414649';
  ROADS_X.forEach(x => ctx.fillRect(x - ROAD_W / 2, 0, ROAD_W, WORLD_H));
  ROADS_Y.forEach(y => ctx.fillRect(0, y - ROAD_W / 2, WORLD_W, ROAD_W));
  ctx.fillStyle = '#555a59';
  ROADS_X.forEach(x => {
    ctx.fillRect(x - ROAD_W / 2, 0, 4, WORLD_H);
    ctx.fillRect(x + ROAD_W / 2 - 4, 0, 4, WORLD_H);
  });
  ROADS_Y.forEach(y => {
    ctx.fillRect(0, y - ROAD_W / 2, WORLD_W, 4);
    ctx.fillRect(0, y + ROAD_W / 2 - 4, WORLD_W, 4);
  });

  // Center lines and pedestrian crossings.
  ctx.fillStyle = '#b6a57e';
  ROADS_X.forEach(x => {
    for (let y = 0; y < WORLD_H; y += 42) {
      if (ROADS_Y.some(ry => Math.abs(y - ry) < ROAD_W / 2 + 14)) continue;
      ctx.fillRect(x - 1.5, y, 3, 19);
    }
  });
  ROADS_Y.forEach(y => {
    for (let x = 0; x < WORLD_W; x += 42) {
      if (ROADS_X.some(rx => Math.abs(x - rx) < ROAD_W / 2 + 14)) continue;
      ctx.fillRect(x, y - 1.5, 19, 3);
    }
  });
  ctx.fillStyle = '#a9afa5';
  ROADS_X.forEach(x => ROADS_Y.forEach(y => {
    for (let i = 0; i < 8; i++) {
      const o = -55 + i * 15;
      ctx.fillRect(x + o, y - 91, 8, 22);
      ctx.fillRect(x + o, y + 69, 8, 22);
      ctx.fillRect(x - 91, y + o, 22, 8);
      ctx.fillRect(x + 69, y + o, 22, 8);
    }
  }));

  // Street palms and amber lights.
  ROADS_X.forEach((x, xi) => {
    for (let y = 90; y < WORLD_H; y += 125) {
      if (ROADS_Y.some(ry => Math.abs(y - ry) < 115)) continue;
      for (const side of [-1, 1]) {
        const px = x + side * 97;
        ctx.fillStyle = '#10241b';
        ctx.beginPath(); ctx.ellipse(px + 8, y + 10, 16, 9, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#203b29'; ctx.lineWidth = 4;
        for (let a = 0; a < 6; a++) {
          const angle = a * Math.PI / 3 + hash(xi, y, a) * .3;
          ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px + Math.cos(angle) * 15, y + Math.sin(angle) * 15); ctx.stroke();
        }
        ctx.fillStyle = '#ba7945'; ctx.beginPath(); ctx.arc(px, y, 3, 0, Math.PI * 2); ctx.fill();
      }
    }
  });
  for (let i = 0; i < 28; i++) {
    const x = 60 + hash(i, 3) * WORLD_W;
    const y = 60 + hash(i, 9) * WORLD_H;
    if (ROADS_X.some(rx => Math.abs(x-rx) < 92) || ROADS_Y.some(ry => Math.abs(y-ry) < 92)) continue;
    ctx.fillStyle = `rgba(255,178,103,${.09 + Math.sin(time / 850 + i) * .03})`;
    ctx.beginPath(); ctx.arc(x, y, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e6ae71'; ctx.fillRect(x - 2, y - 2, 4, 4);
  }
}

type TrafficCar = {
  axis: 'x' | 'y';
  lane: number;
  homeLane: number;
  pos: number;
  speed: number;
  curSpeed: number;
  dir: number;
  color: string;
  stun: number;
  hitCd: number;
};

const TRAFFIC_HL = 14.5;
const TRAFFIC_HW = 8.5;
const PLAYER_HL = 29;
const PLAYER_HW = 15.5;
const TRAFFIC_BRAKE = 0.24; // speed units lost per frame when braking

type Spark = { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; size: number; color: string };
type ShockRing = { x: number; y: number; life: number; maxLife: number; radius: number; color: string };
type FloatLabel = { x: number; y: number; life: number; maxLife: number; text: string };
type TrafficHit = { x: number; y: number; nx: number; ny: number; strength: number; player: boolean };
type Box = { x: number; y: number; fx: number; fy: number; hl: number; hw: number };

const TRAFFIC: TrafficCar[] = Array.from({ length: 18 }, (_, i) => {
  const axis: 'x' | 'y' = i % 2 === 0 ? 'x' : 'y';
  const dir = i % 4 < 2 ? 1 : -1;
  const road = axis === 'x' ? ROADS_Y[i % ROADS_Y.length] : ROADS_X[i % ROADS_X.length];
  const span = axis === 'x' ? WORLD_W : WORLD_H;
  // Right-hand traffic: each car sits on its own side of the centre line.
  const lane = road + (axis === 'x' ? (dir > 0 ? 25 : -25) : (dir > 0 ? -25 : 25));
  const speed = 1.7 + hash(i, 9) * 2.4;
  return {
    axis, lane, homeLane: lane, pos: hash(i, 5) * span, speed, curSpeed: speed, dir,
    color: ['#cdc8ba', '#31485e', '#7e3b35', '#23272b', '#b2a06d', '#575f63'][Math.floor(hash(i, 3) * 6)],
    stun: 0, hitCd: 0,
  };
});

function trafficDir(t: TrafficCar) {
  return t.axis === 'x' ? { fx: t.dir, fy: 0 } : { fx: 0, fy: t.dir };
}
function trafficXY(t: TrafficCar): [number, number] {
  return t.axis === 'x' ? [t.pos, t.lane] : [t.lane, t.pos];
}
function nudgeTraffic(t: TrafficCar, dx: number, dy: number) {
  if (t.axis === 'x') { t.pos += dx; t.lane += dy; } else { t.lane += dx; t.pos += dy; }
}
function trafficBox(t: TrafficCar): Box {
  const { fx, fy } = trafficDir(t);
  const [x, y] = trafficXY(t);
  return { x, y, fx, fy, hl: TRAFFIC_HL, hw: TRAFFIC_HW };
}

// Separating Axis Theorem for two oriented boxes. Returns the minimum push
// vector (normal from a -> b, plus penetration depth) or null when apart.
function overlapBoxes(a: Box, b: Box): { nx: number; ny: number; depth: number } | null {
  const dx = b.x - a.x, dy = b.y - a.y;
  const axes = [
    [a.fx, a.fy], [-a.fy, a.fx],
    [b.fx, b.fy], [-b.fy, b.fx],
  ];
  let depth = Infinity, nx = 0, ny = 0;
  for (const [ax, ay] of axes) {
    const dist = Math.abs(dx * ax + dy * ay);
    const ra = a.hl * Math.abs(a.fx * ax + a.fy * ay) + a.hw * Math.abs(-a.fy * ax + a.fx * ay);
    const rb = b.hl * Math.abs(b.fx * ax + b.fy * ay) + b.hw * Math.abs(-b.fy * ax + b.fx * ay);
    const overlap = ra + rb - dist;
    if (overlap <= 0) return null;
    if (overlap < depth) {
      depth = overlap;
      const sign = dx * ax + dy * ay < 0 ? -1 : 1;
      nx = ax * sign; ny = ay * sign;
    }
  }
  return { nx, ny, depth };
}

function stepTraffic(dt: number, player: Car | null, hits: TrafficHit[]) {
  // 1. Move every traffic car with lane following and junction yielding.
  for (const t of TRAFFIC) {
    if (t.hitCd > 0) t.hitCd = Math.max(0, t.hitCd - dt);
    if (t.stun > 0) t.stun = Math.max(0, t.stun - dt);
    let target = t.stun > 0 ? 0 : t.speed;

    if (t.stun <= 0) {
      // Keep a safe gap behind a slower car in the same lane.
      let gap = Infinity, leaderSpeed = 0;
      for (const o of TRAFFIC) {
        if (o === t || o.axis !== t.axis || o.dir !== t.dir) continue;
        if (Math.abs(o.lane - t.lane) > 30) continue;
        const ahead = (o.pos - t.pos) * t.dir;
        if (ahead > 0 && ahead < gap && ahead < 150) { gap = ahead; leaderSpeed = o.curSpeed; }
      }
      if (gap < Infinity) {
        const allowed = Math.max(0, gap - (TRAFFIC_HL * 2 + 9));
        target = Math.min(target, leaderSpeed + Math.sqrt(2 * TRAFFIC_BRAKE * allowed));
      }

      // Junction rules: stop before an occupied crossing and give horizontal
      // traffic (axis 'x') right of way over vertical traffic.
      const crosses = t.axis === 'x' ? ROADS_X : ROADS_Y;
      let stopDist = Infinity;
      for (const r of crosses) {
        const d = (r - t.pos) * t.dir;
        if (d <= 0 || d > 190) continue;
        const sd = d - ROAD_W / 2 - TRAFFIC_HL;
        if (sd <= -2) continue; // already inside the junction, clear it
        const ixX = t.axis === 'x' ? r : t.lane;
        const ixY = t.axis === 'x' ? t.lane : r;
        let conflict = false;
        for (const o of TRAFFIC) {
          if (o === t || o.axis === t.axis) continue;
          if (o.axis === 'x' ? Math.abs(o.lane - ixY) > ROAD_W / 2 : Math.abs(o.lane - ixX) > ROAD_W / 2) continue;
          const [ox, oy] = trafficXY(o);
          const oex = o.axis === 'x' ? TRAFFIC_HL : TRAFFIC_HW;
          const oey = o.axis === 'x' ? TRAFFIC_HW : TRAFFIC_HL;
          const inBox = Math.abs(ox - ixX) < ROAD_W / 2 + oex && Math.abs(oy - ixY) < ROAD_W / 2 + oey;
          if (inBox) { conflict = true; break; }
          if (t.axis === 'y' && o.axis === 'x') {
            const od = (ixX - o.pos) * o.dir;
            if (od > -ROAD_W / 2 && od < 150 && o.curSpeed > 0.4) { conflict = true; break; }
          }
        }
        if (conflict) stopDist = Math.min(stopDist, Math.max(0, sd - 2));
      }
      if (stopDist < Infinity) {
        target = Math.min(target, Math.sqrt(2 * TRAFFIC_BRAKE * stopDist));
      }
    }

    if (t.curSpeed > target) t.curSpeed = Math.max(target, t.curSpeed - TRAFFIC_BRAKE * dt);
    else t.curSpeed = Math.min(target, t.curSpeed + 0.035 * dt);
    t.pos += t.dir * t.curSpeed * dt;
    if (Math.abs(t.lane - t.homeLane) > 0.05) t.lane += (t.homeLane - t.lane) * Math.min(1, 0.04 * dt);
    const span = t.axis === 'x' ? WORLD_W : WORLD_H;
    if (t.pos > span + 60) { t.pos = -60; t.lane = t.homeLane; t.stun = 0; t.hitCd = 0; }
    if (t.pos < -60) { t.pos = span + 60; t.lane = t.homeLane; t.stun = 0; t.hitCd = 0; }
  }

  // 2. Player vs traffic: push the player out, bounce/scrub speed, shunt the AI car.
  if (player) {
    const pfx = Math.cos(player.angle), pfy = Math.sin(player.angle);
    for (const t of TRAFFIC) {
      const [tx, ty] = trafficXY(t);
      const tf = trafficDir(t);
      const pBox: Box = { x: player.x, y: player.y, fx: pfx, fy: pfy, hl: PLAYER_HL, hw: PLAYER_HW };
      const hit = overlapBoxes(pBox, { x: tx, y: ty, fx: tf.fx, fy: tf.fy, hl: TRAFFIC_HL, hw: TRAFFIC_HW });
      if (!hit) continue;
      const { nx, ny, depth } = hit;
      const ext = TRAFFIC_HL * Math.abs(tf.fx * nx + tf.fy * ny) + TRAFFIC_HW * Math.abs(-tf.fy * nx + tf.fx * ny);
      const hitX = tx - nx * ext, hitY = ty - ny * ext;
      const pvx = player.speed * pfx, pvy = player.speed * pfy;
      const tvx = tf.fx * t.curSpeed, tvy = tf.fy * t.curSpeed;
      const closing = Math.max(0, (pvx - tvx) * nx + (pvy - tvy) * ny);
      const h = pfx * nx + pfy * ny;

      player.x = Math.max(25, Math.min(WORLD_W - 25, player.x - nx * depth));
      player.y = Math.max(25, Math.min(WORLD_H - 25, player.y - ny * depth));
      const shove = Math.min(5, 1 + closing * 0.9);
      nudgeTraffic(t, nx * shove, ny * shove);

      if (closing > 0.1) {
        if (Math.abs(h) > 0.45) {
          const bounce = Math.min(3.4, closing * 0.55 + Math.abs(player.speed) * 0.12);
          player.speed = closing > 0.35 ? -Math.sign(h) * Math.max(0.6, bounce) : 0;
        } else {
          player.speed = closing > 0.35 ? player.speed * 0.45 : 0;
        }
      }
      t.curSpeed *= 0.25;
      t.stun = Math.max(t.stun, 22 + closing * 7);

      if (closing > 0.3 && t.hitCd <= 0) {
        t.hitCd = 18;
        hits.push({ x: hitX, y: hitY, nx, ny, strength: closing, player: true });
      }
    }
  }

  // 3. Traffic vs traffic: safety net in case cars get shunted or meet in a junction.
  for (let i = 0; i < TRAFFIC.length; i++) {
    const a = TRAFFIC[i];
    for (let j = i + 1; j < TRAFFIC.length; j++) {
      const b = TRAFFIC[j];
      const [ax, ay] = trafficXY(a), [bx, by] = trafficXY(b);
      if (Math.abs(ax - bx) > 80 || Math.abs(ay - by) > 80) continue;
      const hit = overlapBoxes(trafficBox(a), trafficBox(b));
      if (!hit) continue;
      const { nx, ny, depth } = hit;
      nudgeTraffic(a, -nx * depth * 0.5, -ny * depth * 0.5);
      nudgeTraffic(b, nx * depth * 0.5, ny * depth * 0.5);
      const af = trafficDir(a), bf = trafficDir(b);
      const closing = Math.max(0, (af.fx * a.curSpeed - bf.fx * b.curSpeed) * nx + (af.fy * a.curSpeed - bf.fy * b.curSpeed) * ny);
      if (closing > 0.25) {
        if (a.axis !== b.axis) {
          const xCar = a.axis === 'x' ? a : b;
          const yCar = a.axis === 'x' ? b : a;
          xCar.stun = Math.max(xCar.stun, 12);
          yCar.stun = Math.max(yCar.stun, 55);
        } else if (a.dir === b.dir) {
          const aAhead = (b.pos - a.pos) * a.dir > 0;
          const front = aAhead ? b : a;
          const rear = aAhead ? a : b;
          front.stun = Math.max(front.stun, 8);
          rear.stun = Math.max(rear.stun, 45);
        } else {
          a.stun = Math.max(a.stun, 35);
          b.stun = Math.max(b.stun, 35);
        }
        a.curSpeed *= 0.3; b.curSpeed *= 0.3;
        if (a.hitCd <= 0 && b.hitCd <= 0) {
          const ext = TRAFFIC_HL * Math.abs(af.fx * nx + af.fy * ny) + TRAFFIC_HW * Math.abs(-af.fy * nx + af.fx * ny);
          hits.push({ x: ax + nx * ext, y: ay + ny * ext, nx, ny, strength: closing, player: false });
        }
        a.hitCd = Math.max(a.hitCd, 24); b.hitCd = Math.max(b.hitCd, 24);
      }
    }
  }
}

function drawTraffic(ctx: CanvasRenderingContext2D) {
  for (const t of TRAFFIC) {
    const [x, y] = trafficXY(t);
    const { fx, fy } = trafficDir(t);
    // The sprite is drawn facing up (-y), so add a quarter turn to align its
    // nose with the direction of travel.
    const angle = Math.atan2(fy, fx) + Math.PI / 2;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = 'rgba(0,0,0,.32)';
    ctx.fillRect(-7, -10, 20, 32);
    roundRect(ctx, -9, -15, 18, 30, 4, t.color);
    ctx.fillStyle = 'rgba(22,30,36,.9)';
    ctx.fillRect(-7, -7, 14, 12);
    ctx.fillStyle = '#f7e6c2';
    ctx.fillRect(-7.5, -15, 5, 3);
    ctx.fillRect(2.5, -15, 5, 3);
    ctx.fillStyle = '#c93b34';
    ctx.fillRect(-7, 12, 5, 3);
    ctx.fillRect(2, 12, 5, 3);
    ctx.restore();
  }
}

function drawMarker(ctx: CanvasRenderingContext2D, x: number, y: number, index: number, active: boolean, done: boolean, time: number, labelMinY = -Infinity) {
  const pulse = 1 + Math.sin(time / 260) * .12;
  ctx.save();
  ctx.translate(x, y);
  if (active) {
    ctx.fillStyle = 'rgba(255,113,122,.13)';
    ctx.beginPath(); ctx.arc(0, 0, 52 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffb69e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, 37 * pulse, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = done ? '#5bd7ae' : active ? '#ff8a79' : '#f4d8a6';
  ctx.shadowColor = ctx.fillStyle as string; ctx.shadowBlur = 23;
  ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#101720';
  ctx.font = 'bold 20px Barlow Condensed, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(done ? '✓' : String(index + 1), 0, 1);
  // Skip the floating name tag when the waypoint is tucked under the HUD.
  if (active && y - 78 >= labelMinY) {
    ctx.font = 'bold 13px Space Mono, monospace';
    const name = POINTS[index].district;
    const width = ctx.measureText(name).width + 24;
    roundRect(ctx, -width / 2, -78, width, 25, 2, '#101720');
    ctx.fillStyle = '#fff0df'; ctx.fillText(name, 0, -65);
  }
  ctx.restore();
}

function drawCar(ctx: CanvasRenderingContext2D, car: Car) {
  ctx.save(); ctx.translate(car.x, car.y); ctx.rotate(car.angle + Math.PI / 2);
  ctx.fillStyle = 'rgba(0,0,0,.48)';
  ctx.beginPath(); ctx.ellipse(7, 9, 22, 34, 0, 0, Math.PI * 2); ctx.fill();
  roundRect(ctx, -17, -31, 34, 62, 8, '#14171c');
  roundRect(ctx, -15, -29, 30, 58, 7, '#121c25');
  ctx.fillStyle = '#f36c64'; ctx.fillRect(-14, -24, 28, 4);
  ctx.fillStyle = '#7893a0'; ctx.fillRect(-12, -12, 24, 13);
  ctx.fillStyle = '#34434a'; ctx.fillRect(-12, 8, 24, 13);
  ctx.fillStyle = '#f3d5aa'; ctx.fillRect(-13, -30, 8, 4); ctx.fillRect(5, -30, 8, 4);
  ctx.shadowBlur = Math.abs(car.speed) > .2 ? 15 : 5; ctx.shadowColor = '#ff3636';
  ctx.fillStyle = '#e93d3d'; ctx.fillRect(-13, 27, 8, 4); ctx.fillRect(5, 27, 8, 4);
  ctx.shadowBlur = 0;
  ctx.restore();
}

function MiniMap({ car, active, completed }: { car: Car; active: number; completed: number[] }) {
  const sx = 135 / WORLD_W, sy = 90 / WORLD_H;
  return <div className="absolute bottom-7 left-5 hidden border border-white/35 bg-[#101a22]/85 p-2 backdrop-blur-md sm:block">
    <div className="mb-1.5 flex justify-between font-mono text-[9px] tracking-widest text-white/60"><span>CITY MAP</span><span>N ↑</span></div>
    <svg width="135" height="90" viewBox="0 0 135 90" aria-label="Mini map showing your position and missions">
      <rect width="135" height="90" fill="#23382e" />
      {ROADS_X.map(x => <rect key={x} x={x*sx - 3} y="0" width="6" height="90" fill="#69706b" />)}
      {ROADS_Y.map(y => <rect key={y} x="0" y={y*sy - 3} width="135" height="6" fill="#69706b" />)}
      {POINTS.map((p,i) => <circle key={i} cx={p.x*sx} cy={p.y*sy} r={i===active ? 4 : 2.5} fill={completed.includes(i) ? '#5bd7ae' : i === active ? '#ff8277' : '#f8e2bc'} />)}
      <circle cx={car.x*sx} cy={car.y*sy} r="3.5" fill="#fff" stroke="#101720" strokeWidth="1" />
    </svg>
  </div>;
}

function Control({ label, code, onChange, className = '' }: { label: string; code: string; onChange: (key: string, down: boolean) => void; className?: string }) {
  return <button type="button" className={`touch-button flex h-14 w-14 items-center justify-center rounded-full font-display text-xl font-bold ${className}`}
    onPointerDown={e => { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); onChange(code, true); }}
    onPointerUp={e => { e.preventDefault(); onChange(code, false); }}
    onPointerCancel={() => onChange(code, false)} aria-label={label}>{label}</button>;
}

export default function Game({ onClose }: { onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const car = useRef<Car>({ x: 400, y: 525, angle: -Math.PI / 2, speed: 0 });
  const keys = useRef<Record<string, boolean>>({});
  const stageRef = useRef<Stage>('intro');
  const activeRef = useRef(0);
  const completedRef = useRef<number[]>([]);
  const [stage, setStage] = useState<Stage>('intro');
  const [active, setActive] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const [near, setNear] = useState(false);
  const [speed, setSpeed] = useState(0);
  const [distance, setDistance] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [radioOn, setRadioOn] = useState(true);
  const audioRef = useRef<CityAudio | null>(null);
  const wasNearRef = useRef(false);

  const getAudio = () => {
    if (!audioRef.current) audioRef.current = new CityAudio();
    return audioRef.current;
  };

  const startWithAudio = () => {
    const ok = getAudio().unlockAndStart(radioOn);
    setSoundOn(ok);
    setGameStage('drive');
  };

  const toggleSound = () => {
    const audio = getAudio();
    if (!soundOn) {
      const ok = audio.unlockAndStart(radioOn);
      setSoundOn(ok);
    } else {
      audio.setMuted(true);
      setSoundOn(false);
    }
  };

  const toggleRadio = () => {
    const audio = getAudio();
    if (!soundOn) {
      const ok = audio.unlockAndStart(true);
      setSoundOn(ok);
      setRadioOn(true);
      return;
    }
    const next = audio.toggleRadio();
    setRadioOn(next);
    audio.playSfx('click');
  };

  useEffect(() => () => { audioRef.current?.dispose(); }, []);

  const setGameStage = (next: Stage) => { stageRef.current = next; setStage(next); };
  const selectMission = (i: number) => {
    activeRef.current = i;
    wasNearRef.current = false;
    setActive(i);
    setGameStage('drive');
    audioRef.current?.playSfx('click');
  };
  const enterMission = useCallback(() => {
    if (stageRef.current !== 'drive') return;
    const p = POINTS[activeRef.current];
    if (Math.hypot(car.current.x - p.x, car.current.y - p.y) < 125) {
      audioRef.current?.playSfx('enter');
      stageRef.current = 'briefing'; setStage('briefing');
    }
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','e','E','Escape'].includes(e.key)) e.preventDefault();
      keys.current[e.key.toLowerCase()] = true;
      if (e.key.toLowerCase() === 'e') enterMission();
      if (e.key === 'Escape') onClose();
    };
    const up = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = false; };
    const blur = () => { keys.current = {}; };
    window.addEventListener('keydown', down); window.addEventListener('keyup', up); window.addEventListener('blur', blur);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); window.removeEventListener('blur', blur); };
  }, [enterMission, onClose]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    let raf = 0, last = 0, lastHud = 0;
    let sparks: Spark[] = [];
    let rings: ShockRing[] = [];
    let labels: FloatLabel[] = [];
    let shake = 0, flash = 0;
    const hits: TrafficHit[] = [];

    const spawnImpact = (ev: TrafficHit) => {
      const strong = Math.min(2.6, ev.strength);
      const count = ev.player ? Math.round(16 + strong * 6) : Math.round(9 + strong * 4);
      const colors = ['#ffd27a', '#ff9d5c', '#fff3cf', '#ffb347', '#ff7d5c'];
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 0.7 + Math.random() * (2.2 + strong * 1.3);
        sparks.push({
          x: ev.x + (Math.random() - .5) * (ev.player ? 16 : 8),
          y: ev.y + (Math.random() - .5) * (ev.player ? 16 : 8),
          vx: Math.cos(a) * sp + ev.nx * (Math.random() - .35) * 2,
          vy: Math.sin(a) * sp + ev.ny * (Math.random() - .35) * 2,
          life: 0, maxLife: 14 + Math.random() * 22,
          size: 1 + Math.random() * 2.1,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
      rings.push({
        x: ev.x, y: ev.y, life: 0,
        maxLife: ev.player ? 26 : 18,
        radius: (ev.player ? 34 : 20) + strong * 12,
        color: ev.player ? '#ffb08e' : '#ffd08a',
      });
      if (ev.player) {
        shake = Math.min(24, shake + 4 + strong * 2.6);
        flash = Math.min(0.85, flash + 0.28 + strong * 0.09);
        labels.push({ x: ev.x, y: ev.y, life: 0, maxLife: 58, text: strong > 2.4 ? 'CRASH!' : 'IMPACT!' });
      }
    };

    const frame = (now: number) => {
      const dt = Math.min((now - (last || now)) / 16.67, 2); last = now;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (canvas.width !== Math.floor(w*dpr) || canvas.height !== Math.floor(h*dpr)) {
        canvas.width = Math.floor(w*dpr); canvas.height = Math.floor(h*dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#1a272a'; ctx.fillRect(0,0,w,h);
      const c = car.current;
      if (stageRef.current === 'drive') {
        const k = keys.current;
        const forward = k.w || k.arrowup || k.accel;
        const back = k.s || k.arrowdown || k.brake;
        const left = k.a || k.arrowleft || k.left;
        const right = k.d || k.arrowright || k.right;
        if (forward) c.speed = Math.min(c.speed + .15*dt, 7.1);
        else if (back) c.speed = Math.max(c.speed - .18*dt, -3.6);
        else c.speed *= Math.pow(.976, dt);
        if (Math.abs(c.speed) < .03) c.speed = 0;
        const turn = Math.min(Math.abs(c.speed)/2, 1) * .055 * dt * Math.sign(c.speed || 1);
        if (left) c.angle -= turn;
        if (right) c.angle += turn;
        const onRoad = ROADS_X.some(x => Math.abs(c.x-x)<ROAD_W/2) || ROADS_Y.some(y => Math.abs(c.y-y)<ROAD_W/2);
        if (!onRoad) c.speed *= Math.pow(.955,dt);
        c.x = Math.max(25, Math.min(WORLD_W-25, c.x + Math.cos(c.angle)*c.speed*dt));
        c.y = Math.max(25, Math.min(WORLD_H-25, c.y + Math.sin(c.angle)*c.speed*dt));
        audioRef.current?.updateEngine(c.speed, true, Boolean(forward || back));
      } else {
        audioRef.current?.updateEngine(0, false, false);
      }

      // Traffic AI, solid vehicle collisions, and player impact responses.
      hits.length = 0;
      stepTraffic(dt, stageRef.current === 'drive' ? c : null, hits);
      for (const hit of hits) {
        spawnImpact(hit);
        if (hit.player || Math.hypot(hit.x - c.x, hit.y - c.y) < 430) audioRef.current?.playSfx('crash');
      }

      const drag = Math.pow(0.9, dt);
      for (const p of sparks) {
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.vx *= drag; p.vy *= drag;
        p.life += dt;
      }
      sparks = sparks.filter(p => p.life < p.maxLife);
      for (const r of rings) r.life += dt;
      rings = rings.filter(r => r.life < r.maxLife);
      for (const l of labels) l.life += dt;
      labels = labels.filter(l => l.life < l.maxLife);
      shake *= Math.pow(0.86, dt); if (shake < 0.15) shake = 0;
      flash *= Math.pow(0.88, dt); if (flash < 0.004) flash = 0;

      const camX = Math.max(0, Math.min(WORLD_W-w, c.x-w/2));
      const camY = Math.max(0, Math.min(WORLD_H-h, c.y-h/2));
      const shX = shake ? (Math.random() - .5) * shake * 2 : 0;
      const shY = shake ? (Math.random() - .5) * shake * 2 : 0;
      ctx.save(); ctx.translate(-camX + shX, -camY + shY);
      drawMap(ctx, now);
      drawTraffic(ctx);
      // Route line to the currently selected mission.
      const goal = POINTS[activeRef.current];
      if (stageRef.current === 'drive' && !completedRef.current.includes(activeRef.current)) {
        ctx.strokeStyle = 'rgba(255,152,126,.55)'; ctx.lineWidth = 4; ctx.setLineDash([12,12]); ctx.lineDashOffset = -now/45;
        ctx.beginPath(); ctx.moveTo(c.x,c.y); ctx.lineTo(goal.x,goal.y); ctx.stroke(); ctx.setLineDash([]);
      }
      POINTS.forEach((p,i) => drawMarker(ctx,p.x,p.y,i,i===activeRef.current,completedRef.current.includes(i),now, camY + (w < 640 ? 90 : 84)));
      drawCar(ctx,c);

      // Crash shockwaves, sparks and floating impact text.
      for (const r of rings) {
        const k = r.life / r.maxLife;
        ctx.globalAlpha = Math.max(0, 0.85 * (1 - k));
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2 + (1 - k) * 3;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius * (0.25 + k * 0.85), 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.lineCap = 'round';
      for (const p of sparks) {
        const k = Math.max(0, 1 - p.life / p.maxLife);
        ctx.globalAlpha = k;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size * (0.4 + k * 0.6);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 1.8, p.y - p.vy * 1.8);
        ctx.stroke();
      }
      ctx.lineCap = 'butt';
      ctx.globalAlpha = 1;
      for (const l of labels) {
        const k = l.life / l.maxLife;
        ctx.globalAlpha = Math.max(0, 1 - k);
        ctx.font = '900 22px "Barlow Condensed", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const ty = l.y - 28 - k * 26;
        ctx.lineWidth = 5;
        ctx.strokeStyle = 'rgba(8,14,20,.88)';
        ctx.strokeText(l.text, l.x, ty);
        ctx.fillStyle = '#ffe3c2';
        ctx.fillText(l.text, l.x, ty);
      }
      ctx.globalAlpha = 1;
      ctx.restore();
      // Subtle cinematic edge shade.
      const shade = ctx.createRadialGradient(w/2,h/2,Math.min(w,h)*.18,w/2,h/2,Math.max(w,h)*.75);
      shade.addColorStop(0,'rgba(0,0,0,0)'); shade.addColorStop(1,'rgba(0,0,0,.34)');
      ctx.fillStyle=shade; ctx.fillRect(0,0,w,h);
      // Red impact vignette on player collisions.
      if (flash > 0.004) {
        const fg = ctx.createRadialGradient(w/2, h/2, Math.min(w,h)*.2, w/2, h/2, Math.max(w,h)*.72);
        fg.addColorStop(0, 'rgba(255,80,60,0)');
        fg.addColorStop(1, `rgba(255,74,54,${flash * 0.5})`);
        ctx.fillStyle = fg; ctx.fillRect(0, 0, w, h);
      }
      if (now-lastHud>100) {
        lastHud=now;
        const rawDist = Math.hypot(c.x-goal.x,c.y-goal.y);
        const dist = Math.round(rawDist/4);
        const isNear = rawDist < 125;
        if (isNear && !wasNearRef.current && stageRef.current === 'drive') {
          audioRef.current?.playSfx('waypoint');
        }
        wasNearRef.current = isNear;
        setDistance(dist); setSpeed(Math.round(Math.abs(c.speed)*18));
        setNear(isNear);
      }
      raf=requestAnimationFrame(frame);
    };
    raf=requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const finishMission = () => {
    audioRef.current?.playSfx('complete');
    const next = [...new Set([...completedRef.current, activeRef.current])];
    completedRef.current = next; setCompleted(next);
    if (next.length === POINTS.length) setGameStage('complete');
    else {
      const nextIndex = POINTS.findIndex((_,i)=>!next.includes(i));
      selectMission(nextIndex);
    }
  };

  const touch = (key: string, down: boolean) => { keys.current[key] = down; };
  const product = PRODUCTS[active];

  return <div className="fixed inset-0 z-[100] bg-[#0c161c] text-white" role="dialog" aria-modal="true" aria-label="Oladevx City driving game">
    <canvas ref={canvasRef} className="absolute inset-0 h-full w-full touch-none" aria-label="Top-down driving map of Oladevx City" />
    <div className="scanline absolute inset-0" />

    <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/60 via-black/20 to-transparent sm:h-36" />
    <div className="game-hud pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-col gap-2 p-3 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[11px] font-bold tracking-[.28em] text-[#ff9787]">OLADEVX CITY <span className="hidden text-white/55 sm:inline">/ FREE ROAM</span></p>
          <p className="mt-1 hidden text-[10px] tracking-widest text-white/60 sm:block">LOS PALMAS DISTRICT · {completed.length}/{POINTS.length} MISSIONS</p>
        </div>
        <div className="pointer-events-auto flex shrink-0 items-center gap-1.5">
          <button onClick={toggleSound} aria-label={soundOn ? 'Mute audio' : 'Turn audio on'} aria-pressed={soundOn} title={soundOn ? 'Audio on' : 'Audio off'}
            className={`flex h-8 w-8 items-center justify-center gap-1.5 border text-[9px] tracking-widest backdrop-blur-md transition-colors sm:h-9 sm:w-auto sm:px-2 md:px-2.5 ${soundOn ? 'border-[#74e7ba]/70 bg-[#123b36]/80 text-[#74e7ba]' : 'border-white/30 bg-black/45 text-white/75 hover:border-white/70'}`}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none" />
              {soundOn ? <><path d="M15.5 9.2a4 4 0 0 1 0 5.6" /><path d="M18.2 6.6a7.6 7.6 0 0 1 0 10.8" /></> : <><path d="M16 9.5l5 5" /><path d="M21 9.5l-5 5" /></>}
            </svg>
            <span className="hidden md:inline">AUDIO {soundOn ? 'ON' : 'OFF'}</span>
          </button>
          <button onClick={toggleRadio} aria-label={soundOn && radioOn ? 'Turn radio off' : 'Turn radio on'} aria-pressed={soundOn && radioOn} title={soundOn && radioOn ? 'Radio: Sunset FM' : 'Radio off'}
            className={`flex h-8 w-8 items-center justify-center gap-1.5 border text-[9px] tracking-widest backdrop-blur-md transition-colors sm:h-9 sm:w-auto sm:px-2 md:px-2.5 ${soundOn && radioOn ? 'border-[#ff9787]/70 bg-black/60 text-[#ffae94]' : 'border-white/30 bg-black/45 text-white/65 hover:border-white/70'}`}>
            {soundOn && radioOn ? (
              <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                <span className="radio-bar w-[2px] bg-current" />
                <span className="radio-bar w-[2px] bg-current" style={{ animationDelay: '.2s' }} />
                <span className="radio-bar w-[2px] bg-current" style={{ animationDelay: '.4s' }} />
              </span>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18V6l10-2v12" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="16.5" cy="16" r="2.5" />
              </svg>
            )}
            <span className="hidden md:inline">{soundOn && radioOn ? 'SUNSET FM' : 'RADIO OFF'}</span>
          </button>
          <button onClick={onClose} aria-label="Exit game" title="Exit game (Esc)"
            className="flex h-8 w-8 items-center justify-center gap-1.5 border border-white/40 bg-black/40 text-[9px] font-bold tracking-[.18em] backdrop-blur-md transition-colors hover:bg-white/20 sm:h-9 sm:w-auto sm:px-2.5 md:px-3">
            <span className="hidden md:inline">EXIT GAME <span className="hidden lg:inline">[ESC]</span></span>
            <span aria-hidden="true" className="text-base leading-none md:text-sm">×</span>
          </button>
        </div>
      </div>
      {stage === 'drive' && (
        <div className="flex max-w-full items-center gap-2 self-start border-l-2 border-[#fa9783] bg-black/60 py-1.5 pl-2 pr-3 backdrop-blur-sm sm:hidden">
          <span className="bg-[#fa8e79] px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none text-[#101720]">0{active+1}</span>
          <span className="truncate font-display text-[17px] font-extrabold uppercase leading-none tracking-wide">{POINTS[active].district}</span>
          <span className="shrink-0 pl-2 text-[9px] text-white/65">{distance}M</span>
        </div>
      )}
    </div>

    {stage === 'drive' && <>
      <div className="game-hud absolute right-6 top-[92px] z-10 hidden max-w-[240px] border-l-2 border-[#fa9783] bg-black/55 px-4 py-3 text-right backdrop-blur-sm sm:block">
        <p className="text-[9px] tracking-[.2em] text-[#ff9b85]">ACTIVE MISSION 0{active+1}</p>
        <p className="mt-1 font-display text-2xl font-extrabold uppercase leading-none lg:text-3xl">{POINTS[active].district}</p>
        <p className="mt-1.5 font-mono text-[9px] text-white/70">{distance}M TO WAYPOINT</p>
      </div>
      <MiniMap car={car.current} active={active} completed={completed} />
      <div className="game-hud absolute bottom-6 right-6 hidden text-right sm:block">
        <p className="font-display text-5xl font-black leading-[.85] lg:text-6xl">{speed}<span className="ml-1 align-baseline text-sm font-normal">KM/H</span></p>
        <p className="mt-2 text-[9px] tracking-widest text-white/55">WASD / ARROWS TO DRIVE · E TO INTERACT</p>
      </div>
      {near && <button onClick={enterMission} className="absolute bottom-36 left-1/2 z-20 -translate-x-1/2 animate-pulse border border-white bg-[#e96865] px-5 py-3 font-mono text-[11px] font-bold tracking-wider shadow-xl sm:bottom-28">{`[ E ] ENTER ${POINTS[active].district}`}</button>}
      <div className="absolute bottom-5 left-4 right-4 z-10 flex items-end justify-between sm:hidden">
        <div className="flex gap-2"><Control label="↶" code="left" onChange={touch}/><Control label="↷" code="right" onChange={touch}/></div>
        <div className="flex gap-2"><Control label="−" code="brake" onChange={touch}/><Control label="GO" code="accel" onChange={touch} className="!border-[#ffac93] !bg-[#ed776c]/70 !text-base"/></div>
      </div>
      <p className="game-hud absolute bottom-23 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] tracking-wider text-white/60 sm:hidden">STEER LEFT / RIGHT · BRAKE / ACCELERATE</p>
    </>}

    {stage === 'intro' && <div className="absolute inset-0 z-20 flex items-start justify-center overflow-y-auto bg-[#060c13]/75 p-5 py-14 backdrop-blur-[7px] sm:items-center sm:py-5">
      <div className="fade-up w-full max-w-xl border border-white/25 bg-[#101b24]/95 p-6 shadow-[0_30px_100px_rgba(0,0,0,.7)] sm:p-10">
        <div className="mb-6 flex items-center justify-between border-b border-white/15 pb-4 font-mono text-[10px] tracking-[.2em] text-[#ff9f8c]"><span>NEW GAME</span><span>001 / OLADEVX CITY</span></div>
        <p className="font-mono text-[11px] tracking-[.23em] text-white/55">WELCOME TO THE CITY</p>
        <h2 className="font-display mt-2 text-6xl font-black uppercase leading-[.85] sm:text-8xl">YOUR CITY.<br/><span className="gradient-text">YOUR MOVE.</span></h2>
        <p className="font-body mt-6 max-w-md text-sm leading-relaxed text-white/70">Take the wheel. Follow the glowing waypoints, enter each district, and discover six real digital products built by Olamide Emmanuel Stephen.</p>
        <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/15 py-4 font-mono text-[10px] leading-relaxed text-white/55"><p>DESKTOP<br/><span className="text-white">WASD / arrows to drive<br/>E to enter a mission</span></p><p>MOBILE<br/><span className="text-white">On-screen controls<br/>Tap ENTER at a waypoint</span></p></div>
        <div className="mt-7 flex flex-wrap gap-3"><button onClick={startWithAudio} className="game-button">START DRIVING ↗</button><button onClick={onClose} className="game-button-outline">EXPLORE INSTEAD</button></div>
      </div>
    </div>}

    {stage === 'briefing' && <div className="absolute inset-0 z-20 flex items-center justify-center overflow-y-auto bg-[#050b12]/85 p-4 py-10 backdrop-blur-md">
      <div key={active} className="fade-up relative w-full max-w-3xl border border-white/25 bg-[#111c26] shadow-[0_30px_100px_rgba(0,0,0,.7)]">
        <div className="relative h-40 overflow-hidden sm:h-52"><img src={product.shots?.[0]?.src ?? '/images/mission-city.jpg'} alt={product.shots?.[0] ? `${product.name} — ${product.shots[0].label}` : 'Cinematic city district'} className={`h-full w-full object-cover ${product.shots?.length ? 'object-top' : ''}`}/><div className="absolute inset-0 bg-gradient-to-t from-[#111c26] to-transparent"/><p className="absolute bottom-4 left-5 font-mono text-[10px] tracking-[.3em] text-[#ffab94] sm:left-8">MISSION {String(active+1).padStart(2,'0')} / {POINTS[active].district}</p></div>
        <div className="px-5 pb-6 sm:px-8 sm:pb-8">
          <div className="flex items-start justify-between gap-4"><h2 className="font-display text-4xl font-black uppercase leading-none sm:text-6xl">{product.name}</h2><span className="shrink-0 border border-[#f6a083]/50 px-2 py-1 font-mono text-[9px] text-[#f6a083]">{product.status.label.toUpperCase()}</span></div>
          <p className="font-body mt-3 text-sm leading-relaxed text-white/75">{product.tagline}</p>
          <div className="mt-5 grid gap-5 border-t border-white/15 pt-5 sm:grid-cols-2"><div><p className="font-mono text-[10px] tracking-[.2em] text-[#ff9787]">THE PROBLEM</p><p className="font-body mt-2 text-xs leading-relaxed text-white/65">{product.problem}</p></div><div><p className="font-mono text-[10px] tracking-[.2em] text-[#ff9787]">THE BUILD</p><ul className="font-body mt-2 space-y-2 text-xs leading-relaxed text-white/70">{product.features.map(f=><li key={f}>↗ {f}</li>)}</ul></div></div>
          <div className="mt-6 flex flex-wrap items-center gap-3"><button onClick={finishMission} className="game-button">MISSION COMPLETE ✓</button>{product.liveUrl && <a href={product.liveUrl} target="_blank" rel="noreferrer" className="game-button-outline">VISIT LIVE SITE ↗</a>}<button onClick={() => setGameStage('drive')} className="font-mono text-[10px] tracking-wider text-white/55 underline underline-offset-4 hover:text-white">BACK TO CITY</button></div>
        </div>
      </div>
    </div>}

    {stage === 'complete' && <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#06100e]/85 p-5 backdrop-blur-lg"><div className="fade-up max-w-xl text-center"><p className="font-mono text-xs tracking-[.3em] text-[#74e7ba]">ALL DISTRICTS EXPLORED</p><h2 className="font-display mt-5 text-7xl font-black uppercase leading-[.83] sm:text-9xl">MISSION<br/><span className="gradient-text">COMPLETE.</span></h2><p className="font-body mx-auto mt-6 max-w-sm text-sm leading-relaxed text-white/70">Six products. Six real problems solved. The city is just the beginning. Ready to build the next one?</p><div className="mt-8 flex justify-center gap-3"><button onClick={onClose} className="game-button">EXPLORE PORTFOLIO</button><button onClick={() => { car.current={ x:400,y:525,angle:-Math.PI/2,speed:0 }; completedRef.current=[]; setCompleted([]); selectMission(0); }} className="game-button-outline">PLAY AGAIN</button></div></div></div>}

    {stage === 'drive' && <div className="absolute left-1/2 top-4 z-10 hidden -translate-x-1/2 gap-1.5 lg:flex">{POINTS.map((p,i)=><button key={p.label} onClick={()=>selectMission(i)} title={`Set waypoint: ${p.label}`} className={`flex h-7 w-7 items-center justify-center border font-mono text-[10px] backdrop-blur-md ${i===active?'border-[#ffb49d] bg-[#fa8e79] text-black':completed.includes(i)?'border-[#80ddb3] bg-[#123b36] text-[#80ddb3]':'border-white/40 bg-black/45 text-white'}`}>{completed.includes(i)?'✓':i+1}</button>)}</div>}
  </div>;
}