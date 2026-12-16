import HL from '../kernel';

const {
  Cam, clamp, facing, fit, extremes, poly, prism, proj, rings, rrect, seg, spring, stepS,
  disposer, mk, place, pointer, put, register, solid,
} = HL;

// PlastOne System Anatomy: five architectural layers (wall aperture, outer frame,
// glazing unit, opening sash, hardware & seal). Scrubbing x parts the layers;
// hovering a layer highlights its silhouette and reads out its stage.
const LAY = [
  { name: 'aperture', r: [0, 0, 118, 86], rad: 6, segs: [[[8, 8], [110, 8]], [[8, 78], [110, 78]]] },
  { name: 'outer frame', r: [8, 8, 110, 78], rad: 5, sel: [16, 16, 102, 70], segs: [[[16, 12], [102, 12]]] },
  { name: 'glazing', r: [18, 18, 100, 68], rad: 4, segs: [[[26, 26], [62, 60]], [[36, 24], [52, 40]]], dots: [[24, 24], [94, 24], [24, 62], [94, 62]] },
  { name: 'sash profile', r: [12, 12, 106, 74], rad: 4.5, sel: [21, 21, 97, 65], segs: [[[59, 14], [59, 72]]] },
  { name: 'seal & fit', r: [22, 22, 96, 64], rad: 3.5, segs: [[[28, 30], [88, 30]], [[28, 56], [88, 56]]], dots: [[88, 43]] },
];

const REST = 0.34, TK = 2.6;

function inside(pt, pg) {
  let c = false;
  for (let i = 0, j = pg.length - 1; i < pg.length; j = i++) {
    const [xi, yi] = pg[i], [xj, yj] = pg[j];
    if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let gapMax = value, act = 1, lastP = null;
  const e = spring(REST, { eps: 0.002 });
  const C = Cam(45, 0.5, 1.50);
  fit(C, [[0, 0, 0], [118, 86, 0], [118, 0, 0], [0, 86, 0], [0, 0, 4 * 36 + TK], [118, 0, 4 * 36 + TK]], 200, 162);
  const P = proj(C), front = facing(C);
  const g = mk('g', {}, svg);

  const els = LAY.map((L, i) => {
    const [ring, inner] = rings(...L.r, L.rad, 1.3);
    const ext = extremes(P, ring);
    const guide = i > 0 ? mk('path', { class: 'nf dash' }, g) : null;
    const el = solid(g);
    const marks = mk('path', { class: 'nf lo' }, el.g);
    const selRing = L.sel ? rrect(...L.sel, 2.2) : null;
    const selEl = L.sel ? mk('path', { class: 'nf sil' }, el.g) : null;
    const dotEls = L.dots ? L.dots.map(() => mk('circle', { r: 1.35, class: 'dot m' }, el.g)) : null;
    return { ring, inner, ext, guide, el, marks, selRing, selEl, dotEls };
  });

  const corners = ([x0, y0, x1, y1], z) => [P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)];

  function pick(p) {
    if (!p) return -1;
    for (let i = LAY.length - 1; i >= 0; i--) {
      if (inside(p, corners(LAY[i].r, i * gapMax * e.t + TK))) return i;
    }
    return -1;
  }

  function setAct(next) {
    const target = next >= 0 ? next : 1;
    if (target === act && (next >= 0) === (lastP !== null)) return;
    act = target;
    els.forEach((E, i) => E.el.sil.classList.toggle('hi', i === act));
    B.wake();
  }

  let drawn = NaN, drawnAct = -1;
  const B = register(stage, (dt) => {
    const m = stepS(e, dt);
    const z = (i) => i * gapMax * e.x;
    if (e.x !== drawn || act !== drawnAct) {
      drawn = e.x;
      drawnAct = act;
      LAY.forEach((L, i) => {
        const E = els[i], zi = z(i), zt = zi + TK;
        put(E.el, prism(P, front, E.ring, E.inner, zi, zt));
        E.marks.setAttribute('d', L.segs.map(([a, b]) => seg(P(a[0], a[1], zt), P(b[0], b[1], zt))).join(''));
        if (E.selEl && E.selRing) E.selEl.setAttribute('d', poly(E.selRing.map((q) => P(q.u, q.v, zt))));
        if (E.dotEls && L.dots) L.dots.forEach(([dx, dy], k) => place(E.dotEls[k], P(dx, dy, zt)));
        if (E.guide) {
          const zp = z(i - 1) + TK;
          E.guide.setAttribute('d', E.ext.map((q) => seg(P(q.u, q.v, zi), P(q.u, q.v, zp))).join(''));
        }
      });
    }
    read.textContent = lastP && act >= 0 ? `0${act + 1} · ${LAY[act].name}` : 'rest';
    return m;
  });
  bag.add(B.unregister);
  setAct(1);

  bag.add(pointer(stage, {
    move: (p) => { lastP = p; e.t = REST + (1 - REST) * clamp((p[0] - 60) / 280, 0, 1); setAct(pick(p)); B.wake(); },
    leave: () => { lastP = null; e.t = REST; setAct(-1); B.wake(); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { gapMax = v; if (lastP) setAct(pick(lastP)); B.wake(); },
    destroy: bag.dispose,
  };
}

export const assembly = {
  name: 'assembly',
  means: 'Exploded uPVC opening layers from wall aperture to outer frame, glazing, sash and seal.',
  rules: [1, 3, 4, 5, 6, 8, 9],
  range: [18, 28, 36],
  tour: [[140, 210], [200, 170], [250, 118], null],
  mount,
};
export default assembly;
