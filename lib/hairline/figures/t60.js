import HL from '../kernel';

const {
  Cam, clamp, facing, fit, hull, open, poly, prism, proj, rad, rings, rrect, seg, unproj,
  tset, tval, tdone, tween, disposer, mk, place, pointer, put, reflect, register, solid,
} = HL;

// T-60 Double-sash casement: central vertical mullion with two hinged sashes
// that swing open on corner hinges with 700ms staggered ease-out tweens.
const W = 124, D = 18, H = 90, FT = 5, MW = 5.4, TK = 3.2;
const INNER_W = (W - 2 * FT - MW) / 2;
const INNER_H = H - 2 * FT;
const REST_A = [18, 5];

function box(g, P, front, x0, x1, y0, y1, z0, z1, r, b) {
  const [ring, inner] = rings(x0, y0, x1, y1, r, b);
  const el = solid(g);
  put(el, prism(P, front, ring, inner, z0, z1));
  return el;
}

function makeCasement(parent) {
  const g = mk('g', {}, parent);
  const body = solid(g);
  const glass = mk('path', { class: 'nf' }, g);
  const sheen = mk('path', { class: 'nf lo' }, g);
  const handle = mk('circle', { r: 1.5, class: 'dot off' }, g);
  return { g, body, glass, sheen, handle };
}

function drawCasement(sash, P, front, hingeX, dir, deg, act) {
  const th = rad(deg), ca = Math.cos(th), sa = Math.sin(th);
  const mapPt = (u, v, w) => P(hingeX + dir * (u * ca - w * sa), D - 2 + u * sa + w * ca, FT + v);
  const outer = rrect(0, 0, INNER_W, INNER_H, 2.2, 5);
  const inner = rrect(1.4, 1.4, INNER_W - 1.4, INNER_H - 1.4, 1.4, 5);
  const fPts = outer.map((q) => mapPt(q.u, q.v, 0));
  const bPts = outer.map((q) => mapPt(q.u, q.v, -TK));
  const crPts = inner.map((q) => mapPt(q.u, q.v, 0));

  sash.body.sil.setAttribute('d', poly(hull(fPts.concat(bPts))));
  sash.body.sil.classList.toggle('hi', act);
  sash.body.cr.setAttribute('d', open(crPts.slice(0, Math.ceil(crPts.length * 0.6))));

  const pane = rrect(6.5, 6.5, INNER_W - 6.5, INNER_H - 6.5, 1.2, 4);
  sash.glass.setAttribute('d', poly(pane.map((q) => mapPt(q.u, q.v, 0.1))));
  sash.sheen.setAttribute(
    'd',
    seg(mapPt(12, 18, 0.2), mapPt(INNER_W - 14, INNER_H - 22, 0.2)) +
      seg(mapPt(16, 12, 0.2), mapPt(26, 30, 0.2)),
  );
  place(sash.handle, mapPt(INNER_W - 3.6, INNER_H * 0.48, 0.8));
  sash.handle.setAttribute('class', act ? 'dot' : 'dot off');
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let maxDeg = value;
  const C = Cam(45, 0.5, 1.78);
  fit(C, [[0, 0, 0], [W, D + INNER_W * 0.85, 0], [W, 0, 0], [0, D, 0], [0, 0, H], [W, D, H]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk('g', {}, svg);
  const [baseRing] = rings(0, 0, W, D, 3.2, 1.1);
  reflect(svg, g, P, front, baseRing, 0, 14);

  box(g, P, front, 0, FT, 0, D, FT, H - FT, 1.4, 0.7);
  box(g, P, front, 0, W, 0, D, 0, FT, 2.2, 0.9);
  box(g, P, front, W / 2 - MW / 2, W / 2 + MW / 2, 1.5, D - 1.5, FT, H - FT, 1.2, 0.6);
  box(g, P, front, W - FT, W, 0, D, FT, H - FT, 1.4, 0.7);
  box(g, P, front, 0, W, 0, D, H - FT, H, 2.2, 0.9);

  const leftSash = makeCasement(g), rightSash = makeCasement(g);
  const tw = [tween(REST_A[0], 700), tween(REST_A[1], 700)];
  let act = 0, over = null, drawn = [NaN, NaN], drawnAct = -1;

  function retarget(now) {
    if (!over) {
      act = 0;
      tset(tw[0], REST_A[0], now, 0);
      tset(tw[1], REST_A[1], now, 45);
      read.textContent = 'rest';
    } else {
      const u = clamp((over[0] - FT) / (W - 2 * FT), 0, 1);
      act = u < 0.5 ? 0 : 1;
      if (act === 0) {
        tset(tw[0], maxDeg, now, 0);
        tset(tw[1], 6, now, 50);
        read.textContent = `sash L · ${Math.round(maxDeg)}°`;
      } else {
        tset(tw[0], 6, now, 50);
        tset(tw[1], maxDeg, now, 0);
        read.textContent = `sash R · ${Math.round(maxDeg)}°`;
      }
    }
    B.wake();
  }

  const B = register(stage, (_dt, now) => {
    const a0 = tval(tw[0], now), a1 = tval(tw[1], now);
    const moving = !tdone(tw[0], now) || !tdone(tw[1], now);
    if (a0 !== drawn[0] || a1 !== drawn[1] || act !== drawnAct) {
      drawn[0] = a0; drawn[1] = a1; drawnAct = act;
      drawCasement(leftSash, P, front, FT, 1, a0, act === 0 || act === 2);
      drawCasement(rightSash, P, front, W - FT, -1, a1, act === 1 || act === 2);
    }
    return moving;
  });
  bag.add(B.unregister);
  drawCasement(leftSash, P, front, FT, 1, REST_A[0], true);
  drawCasement(rightSash, P, front, W - FT, -1, REST_A[1], false);

  bag.add(pointer(stage, {
    move: (p) => { over = unproj(C, p[0], p[1], H * 0.45); retarget(performance.now()); },
    leave: () => { over = null; retarget(performance.now()); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { maxDeg = v; if (over) retarget(performance.now()); },
    destroy: bag.dispose,
  };
}

export const t60 = {
  name: 't60',
  means: 'Double-sash casement frame whose hinged sashes swing open toward the pointer.',
  rules: [1, 2, 4, 5, 8, 9],
  range: [34, 54, 72],
  tour: [[148, 178], [254, 152], [200, 162], null],
  mount,
};
export default t60;
