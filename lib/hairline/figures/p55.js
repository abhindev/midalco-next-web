import HL from '../kernel';

const {
  Cam, clamp, facing, fit, hull, open, poly, prism, proj, rad, rings, rrect, seg, unproj,
  tdone, tset, tval, tween, disposer, mk, place, pointer, put, reflect, register, solid,
} = HL;

// P-55 Sliding and casement combo: left hinged casement sash beside a
// mesh-compatible sliding bay with a rear mesh screen and front glazed slider.
const W = 136, D = 22, H = 88, FT = 4.6, MW = 4.8, TK = 3;
const CASE_W = 44, SLIDE_X0 = FT + CASE_W + MW, SLIDE_W = W - FT - SLIDE_X0;
const LEAF_W = SLIDE_W * 0.56, INNER_H = H - 2 * FT;

function box(g, P, front, x0, x1, y0, y1, z0, z1, r, b) {
  const [ring, inner] = rings(x0, y0, x1, y1, r, b);
  const el = solid(g);
  put(el, prism(P, front, ring, inner, z0, z1));
  return el;
}

function makeHollow(parent, isMesh) {
  const g = mk('g', {}, parent);
  const glass = !isMesh ? mk('path', { class: 'nf lo' }, g) : null;
  const dots = [];
  if (isMesh) {
    for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) dots.push(mk('circle', { r: 0.9, class: 'dot off' }, g));
  }
  return { g, glass, dots, parts: [solid(g), solid(g), solid(g), solid(g)] };
}

function drawHollow(sash, P, front, x, y, w, act) {
  const x0 = x, x1 = x + w, y0 = y, y1 = y + TK, z0 = FT, z1 = H - FT, t = 2.9;
  const [lR, lI] = rings(x0, y0, x0 + t, y1, 0.85, 0.5);
  const [bR, bI] = rings(x0, y0, x1, y1, 0.85, 0.5);
  const [tR, tI] = rings(x0, y0, x1, y1, 0.85, 0.5);
  const [rR, rI] = rings(x1 - t, y0, x1, y1, 0.85, 0.5);
  put(sash.parts[0], prism(P, front, lR, lI, z0 + t, z1 - t));
  put(sash.parts[1], prism(P, front, bR, bI, z0, z0 + t));
  put(sash.parts[2], prism(P, front, tR, tI, z1 - t, z1));
  put(sash.parts[3], prism(P, front, rR, rI, z0 + t, z1 - t));
  sash.parts.forEach((p) => p.sil.classList.toggle('hi', act));

  const ym = (y0 + y1) / 2;
  if (sash.glass) {
    sash.glass.setAttribute('d', seg(P(x0 + 8, ym, z0 + 14), P(x1 - 8, ym, z1 - 18)));
  }
  if (sash.dots.length) {
    let k = 0;
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 4; c++) {
        place(sash.dots[k], P(x0 + 7 + (c * (w - 14)) / 3, ym, z0 + 10 + (r * (z1 - z0 - 20)) / 5));
        sash.dots[k].setAttribute('class', act ? 'dot' : 'dot off');
        k++;
      }
    }
  }
}

function drawCasement(el, P, front, deg, act) {
  const th = rad(deg), ca = Math.cos(th), sa = Math.sin(th);
  const mapPt = (u, v, w) => P(FT + u * ca - w * sa, D - 2 + u * sa + w * ca, FT + v);
  const outer = rrect(0, 0, CASE_W, INNER_H, 2.1, 5);
  const inner = rrect(1.3, 1.3, CASE_W - 1.3, INNER_H - 1.3, 1.3, 5);
  el.body.sil.setAttribute('d', poly(hull(outer.map((q) => mapPt(q.u, q.v, 0)).concat(outer.map((q) => mapPt(q.u, q.v, -TK))))));
  el.body.sil.classList.toggle('hi', act);
  el.body.cr.setAttribute('d', open(inner.slice(0, Math.ceil(inner.length * 0.6)).map((q) => mapPt(q.u, q.v, 0))));
  const pane = rrect(5.8, 5.8, CASE_W - 5.8, INNER_H - 5.8, 1.1, 4);
  el.glass.setAttribute('d', poly(pane.map((q) => mapPt(q.u, q.v, 0.1))));
  el.sheen.setAttribute('d', seg(mapPt(10, 16, 0.2), mapPt(CASE_W - 10, INNER_H - 20, 0.2)));
  place(el.handle, mapPt(CASE_W - 3.2, INNER_H * 0.48, 0.7));
  el.handle.setAttribute('class', act ? 'dot' : 'dot off');
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let reach = value;
  const C = Cam(45, 0.5, 1.76);
  fit(C, [[0, 0, 0], [W, D + CASE_W * 0.75, 0], [W, 0, 0], [0, D, 0], [0, 0, H], [W, D, H]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk('g', {}, svg);
  const [baseRing] = rings(0, 0, W, D, 3.2, 1.1);
  reflect(svg, g, P, front, baseRing, 0, 14);

  box(g, P, front, 0, FT, 0, D, FT, H - FT, 1.4, 0.7);
  box(g, P, front, 0, W, 0, D, 0, FT, 2.2, 0.9);

  const cg = mk('g', {}, g);
  const casement = {
    body: solid(cg),
    glass: mk('path', { class: 'nf' }, cg),
    sheen: mk('path', { class: 'nf lo' }, cg),
    handle: mk('circle', { r: 1.4, class: 'dot' }, cg),
  };

  box(g, P, front, FT + CASE_W, SLIDE_X0, 1.5, D - 1.5, FT, H - FT, 1.2, 0.6);
  const meshLeaf = makeHollow(g, true);
  const slideLeaf = makeHollow(g, false);
  box(g, P, front, W - FT, W, 0, D, FT, H - FT, 1.4, 0.7);
  box(g, P, front, 0, W, 0, D, H - FT, H, 2.2, 0.9);

  const maxSlide = SLIDE_X0 + SLIDE_W - LEAF_W;
  const restSlide = SLIDE_X0 + 8;
  const twC = tween(16, 700), twS = tween(restSlide, 700), twM = tween(maxSlide - 4, 700);
  let act = 0, over = null, dC = NaN, dS = NaN, dM = NaN, dA = -1;

  function retarget(now) {
    if (!over) {
      act = 0;
      tset(twC, 16, now, 0);
      tset(twS, restSlide, now, 40);
      tset(twM, maxSlide - 4, now, 60);
      read.textContent = 'rest';
    } else {
      const x = clamp(over[0], FT, W - FT);
      if (x < SLIDE_X0) {
        act = 0;
        tset(twC, 22 + reach * 34, now, 0);
        tset(twS, restSlide, now, 45);
        tset(twM, maxSlide, now, 70);
        read.textContent = 'casement';
      } else if (x < SLIDE_X0 + SLIDE_W * 0.52) {
        act = 1;
        tset(twC, 4, now, 45);
        tset(twS, lerp(restSlide, maxSlide, 0.4 + reach * 0.6), now, 0);
        tset(twM, SLIDE_X0 + 4, now, 50);
        read.textContent = 'slider';
      } else {
        act = 2;
        tset(twC, 4, now, 60);
        tset(twS, maxSlide, now, 35);
        tset(twM, SLIDE_X0 + 2, now, 0);
        read.textContent = 'mesh';
      }
    }
    B.wake();
  }

  function lerp(a, b, t) {
    return a + (b - a) * clamp(t, 0, 1);
  }

  const B = register(stage, (_dt, now) => {
    const c = tval(twC, now), s = tval(twS, now), m = tval(twM, now);
    const mv = !tdone(twC, now) || !tdone(twS, now) || !tdone(twM, now);
    if (c !== dC || s !== dS || m !== dM || act !== dA) {
      dC = c; dS = s; dM = m; dA = act;
      drawCasement(casement, P, front, c, act === 0);
      drawHollow(meshLeaf, P, front, m, 5.2, LEAF_W, act === 2);
      drawHollow(slideLeaf, P, front, s, 12.6, LEAF_W, act === 1);
    }
    return mv;
  });
  bag.add(B.unregister);
  drawCasement(casement, P, front, 16, true);
  drawHollow(meshLeaf, P, front, maxSlide - 4, 5.2, LEAF_W, false);
  drawHollow(slideLeaf, P, front, restSlide, 12.6, LEAF_W, false);

  bag.add(pointer(stage, {
    move: (p) => { over = unproj(C, p[0], p[1], H * 0.45); retarget(performance.now()); },
    leave: () => { over = null; retarget(performance.now()); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { reach = v; if (over) retarget(performance.now()); },
    destroy: bag.dispose,
  };
}

export const p55 = {
  name: 'p55',
  means: 'Combined casement sash and mesh-compatible sliding bay in one frame.',
  rules: [1, 2, 4, 5, 8, 9],
  range: [0.35, 0.72, 1],
  tour: [[140, 178], [218, 158], [262, 146], null],
  mount,
};
export default p55;
