import HL from '../kernel';

const {
  Cam, clamp, facing, fit, prism, proj, rings, seg, spring, stepS, unproj,
  disposer, mk, place, pointer, put, reflect, register, solid,
} = HL;

// T-62 Multi-track sliding: 3 parallel tracks (rear glass, center mesh, front glass).
// Pointer scrubs across the frame to pick a track and slide its panel open.
const W = 132, D = 26, H = 88, FT = 4.6, ST = 6, HT = 5, SW = 58, TK = 3.2;
const YS = [3.8, 11.4, 19.0];
const REST_X = [66, 37, 8];
const LABELS = ['track 1 · sash', 'track 2 · mesh', 'track 3 · sash'];

function makeFrame(g, P, front, x0, x1, y0, y1, z0, z1, r, b) {
  const [ring, inner] = rings(x0, y0, x1, y1, r, b);
  const el = solid(g);
  put(el, prism(P, front, ring, inner, z0, z1));
  return el;
}

function makeSash(parent, isMesh) {
  const g = mk('g', {}, parent);
  const glass = !isMesh ? mk('path', { class: 'nf lo' }, g) : null;
  const dots = [];
  if (isMesh) {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 5; c++) dots.push(mk('circle', { r: 0.9, class: 'dot off' }, g));
    }
  }
  const left = solid(g), bot = solid(g), top = solid(g), right = solid(g);
  return { g, glass, dots, parts: [left, bot, top, right], isMesh };
}

function drawSash(sash, P, front, x, y, act) {
  const x0 = x, x1 = x + SW, y0 = y, y1 = y + TK, z0 = ST, z1 = H - HT, t = 3.2;
  const [lR, lI] = rings(x0, y0, x0 + t, y1, 0.9, 0.55);
  const [bR, bI] = rings(x0, y0, x1, y1, 0.9, 0.55);
  const [tR, tI] = rings(x0, y0, x1, y1, 0.9, 0.55);
  const [rR, rI] = rings(x1 - t, y0, x1, y1, 0.9, 0.55);
  put(sash.parts[0], prism(P, front, lR, lI, z0 + t, z1 - t));
  put(sash.parts[1], prism(P, front, bR, bI, z0, z0 + t));
  put(sash.parts[2], prism(P, front, tR, tI, z1 - t, z1));
  put(sash.parts[3], prism(P, front, rR, rI, z0 + t, z1 - t));
  sash.parts.forEach((p) => p.sil.classList.toggle('hi', act));

  const ym = (y0 + y1) / 2;
  if (sash.glass) {
    sash.glass.setAttribute(
      'd',
      seg(P(x0 + 11, ym, z0 + 18), P(x0 + 25, ym, z1 - 18)) +
        seg(P(x0 + 20, ym, z0 + 14), P(x0 + 30, ym, z0 + 34)),
    );
  }
  if (sash.dots.length) {
    let k = 0;
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 5; c++) {
        const px = x0 + 9 + (c * (SW - 18)) / 4;
        const pz = z0 + 11 + (r * (z1 - z0 - 22)) / 6;
        place(sash.dots[k], P(px, ym, pz));
        sash.dots[k].setAttribute('class', act ? 'dot' : 'dot off');
        k++;
      }
    }
  }
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let travel = value;
  const C = Cam(45, 0.5, 1.85);
  fit(C, [[0, 0, 0], [W, D, 0], [W, 0, 0], [0, D, 0], [0, 0, H], [W, D, H]], 200, 168);
  const P = proj(C), front = facing(C);

  const g = mk('g', {}, svg);
  const [baseRing] = rings(0, 0, W, D, 3.2, 1.1);
  reflect(svg, g, P, front, baseRing, 0, 14);

  makeFrame(g, P, front, 0, FT, 0, D, ST, H - HT, 1.4, 0.7);
  makeFrame(g, P, front, 0, W, 0, D, 0, ST, 2.2, 0.9);
  for (let t = 0; t < 2; t++) {
    makeFrame(g, P, front, FT, W - FT, YS[t] + TK + 1.2, YS[t] + TK + 2.4, ST, ST + 1.5, 0.4, 0.25);
  }

  const sashes = [makeSash(g, false), makeSash(g, true), makeSash(g, false)];
  const sp = REST_X.map((x) => spring(x, { eps: 0.08 }));
  const drawn = [NaN, NaN, NaN];
  let act = 2, over = null;

  makeFrame(g, P, front, W - FT, W, 0, D, ST, H - HT, 1.4, 0.7);
  makeFrame(g, P, front, 0, W, 0, D, H - HT, H, 2.2, 0.9);

  function retarget() {
    if (!over) {
      act = 2;
      sp.forEach((s, i) => { s.t = REST_X[i]; });
      read.textContent = 'rest';
    } else {
      const u = clamp((over[0] - FT) / (W - 2 * FT), 0, 1);
      act = u < 0.34 ? 2 : u < 0.68 ? 1 : 0;
      const maxX = W - FT - SW;
      sp[0].t = clamp(lerpX(maxX, FT, u * 0.85), FT, maxX);
      sp[1].t = clamp(lerpX(FT + travel * 0.4, maxX - travel * 0.4, u), FT, maxX);
      sp[2].t = clamp(lerpX(FT, maxX, u * 0.9), FT, maxX);
      read.textContent = LABELS[act];
    }
    B.wake();
  }

  function lerpX(a, b, t) {
    return a + (b - a) * clamp(t, 0, 1);
  }

  const B = register(stage, (dt) => {
    let m = false;
    for (let i = 0; i < 3; i++) {
      if (stepS(sp[i], dt)) m = true;
      const x = Math.round(sp[i].x * 20) / 20;
      if (x !== drawn[i] || m) {
        drawn[i] = x;
        drawSash(sashes[i], P, front, x, YS[i], i === act);
      }
    }
    return m;
  });
  bag.add(B.unregister);
  drawSash(sashes[0], P, front, REST_X[0], YS[0], false);
  drawSash(sashes[1], P, front, REST_X[1], YS[1], false);
  drawSash(sashes[2], P, front, REST_X[2], YS[2], true);

  bag.add(pointer(stage, {
    move: (p) => { over = unproj(C, p[0], p[1], H * 0.45); retarget(); },
    leave: () => { over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { travel = v; if (over) retarget(); },
    destroy: bag.dispose,
  };
}

export const t62 = {
  name: 't62',
  means: 'Three-track sliding frame with parallel glazed sashes and a center mesh track.',
  rules: [1, 3, 4, 5, 9],
  range: [12, 26, 40],
  tour: [[135, 175], [200, 162], [265, 148], null],
  mount,
};
export default t62;
