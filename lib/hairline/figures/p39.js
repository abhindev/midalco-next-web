import HL from '../kernel';

const {
  Cam, clamp, facing, fit, hull, open, poly, prism, proj, rad, rings, rrect, seg, unproj,
  tdone, tset, tval, tween, disposer, mk, place, pointer, put, reflect, register, solid,
} = HL;

// P-39 Compact casement: upper top-hung awning sash tilting outward above
// four pitched ventilation louver blades that open in a staggered wave.
const W = 82, D = 18, H = 104, FT = 4.6, TH = 4.2, TK = 2.6;
const TRANSOM_Z = 48;
const AWNING_H = H - FT - (TRANSOM_Z + TH);
const AWNING_W = W - 2 * FT;
const N_LOUVERS = 4;
const LOUVER_H = 8.4;

function box(g, P, front, x0, x1, y0, y1, z0, z1, r, b) {
  const [ring, inner] = rings(x0, y0, x1, y1, r, b);
  const el = solid(g);
  put(el, prism(P, front, ring, inner, z0, z1));
  return el;
}

function drawTilt(el, P, topZ, width, height, deg, act, withGlass) {
  const th = rad(deg), ca = Math.cos(th), sa = Math.sin(th);
  const mapPt = (u, v, w) => P(FT + u, D - 2 + (height - v) * sa + w * ca, topZ - (height - v) * ca + w * sa);
  const outer = rrect(0, 0, width, height, 1.8, 5);
  const inner = rrect(1.2, 1.2, width - 1.2, height - 1.2, 1.1, 5);
  el.body.sil.setAttribute('d', poly(hull(outer.map((q) => mapPt(q.u, q.v, 0)).concat(outer.map((q) => mapPt(q.u, q.v, -TK))))));
  el.body.sil.classList.toggle('hi', act);
  el.body.cr.setAttribute('d', open(inner.slice(0, Math.ceil(inner.length * 0.55)).map((q) => mapPt(q.u, q.v, 0))));
  if (withGlass && el.glass) {
    const pane = rrect(5.5, 5.5, width - 5.5, height - 5.5, 1, 4);
    el.glass.setAttribute('d', poly(pane.map((q) => mapPt(q.u, q.v, 0.1))));
    el.sheen.setAttribute('d', seg(mapPt(10, 10, 0.2), mapPt(width - 12, height - 12, 0.2)));
    place(el.stay, mapPt(width / 2, 3.2, 0.6));
    el.stay.setAttribute('class', act ? 'dot' : 'dot off');
  }
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let maxTilt = value;
  const C = Cam(45, 0.5, 1.82);
  fit(C, [[0, 0, 0], [W, D + 26, 0], [W, 0, 0], [0, D, 0], [0, 0, H], [W, D, H]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk('g', {}, svg);
  const [baseRing] = rings(0, 0, W, D, 3.2, 1.1);
  reflect(svg, g, P, front, baseRing, 0, 14);

  box(g, P, front, 0, FT, 0, D, FT, H - FT, 1.4, 0.7);
  box(g, P, front, 0, W, 0, D, 0, FT, 2.2, 0.9);

  const louvers = [];
  for (let i = 0; i < N_LOUVERS; i++) {
    const zTop = FT + 7 + i * 9.5;
    louvers.push({ zTop, body: solid(g) });
  }

  box(g, P, front, FT, W - FT, 1, D - 1, TRANSOM_Z, TRANSOM_Z + TH, 1.2, 0.6);

  const ag = mk('g', {}, g);
  const awning = {
    body: solid(ag),
    glass: mk('path', { class: 'nf' }, ag),
    sheen: mk('path', { class: 'nf lo' }, ag),
    stay: mk('circle', { r: 1.4, class: 'dot' }, ag),
  };

  box(g, P, front, W - FT, W, 0, D, FT, H - FT, 1.4, 0.7);
  box(g, P, front, 0, W, 0, D, H - FT, H, 2.2, 0.9);

  const twA = tween(18, 700);
  const twL = Array.from({ length: N_LOUVERS }, () => tween(22, 700));
  let act = 0, over = null, dA = NaN, dAct = -1;
  const dL = new Array(N_LOUVERS).fill(NaN);

  function retarget(now) {
    if (!over) {
      act = 0;
      tset(twA, 18, now, 0);
      twL.forEach((tw, i) => tset(tw, 22, now, (i + 1) * 40));
      read.textContent = 'rest';
    } else {
      const zEst = clamp(over[2], 0, H);
      if (zEst >= TRANSOM_Z) {
        act = 0;
        tset(twA, maxTilt, now, 0);
        twL.forEach((tw, i) => tset(tw, 16, now, (N_LOUVERS - i) * 35));
        read.textContent = `top-hung · ${Math.round(maxTilt)}°`;
      } else {
        const idx = clamp(Math.floor((zEst - FT) / 10), 0, N_LOUVERS - 1);
        act = idx + 1;
        tset(twA, 10, now, 40);
        twL.forEach((tw, i) => {
          const dist = Math.abs(i - idx);
          tset(tw, clamp(maxTilt * (1 - dist * 0.16), 14, maxTilt), now, dist * 45);
        });
        read.textContent = `louver ${N_LOUVERS - idx}`;
      }
    }
    B.wake();
  }

  const B = register(stage, (_dt, now) => {
    const a = tval(twA, now);
    let mv = !tdone(twA, now);
    if (a !== dA || act !== dAct) {
      dA = a;
      drawTilt(awning, P, H - FT, AWNING_W, AWNING_H, a, act === 0, true);
    }
    for (let i = 0; i < N_LOUVERS; i++) {
      const lv = tval(twL[i], now);
      if (!tdone(twL[i], now)) mv = true;
      if (lv !== dL[i] || act !== dAct) {
        dL[i] = lv;
        drawTilt(louvers[i], P, louvers[i].zTop, AWNING_W, LOUVER_H, lv, act === i + 1, false);
      }
    }
    dAct = act;
    return mv;
  });
  bag.add(B.unregister);
  drawTilt(awning, P, H - FT, AWNING_W, AWNING_H, 18, true, true);
  louvers.forEach((lv) => drawTilt(lv, P, lv.zTop, AWNING_W, LOUVER_H, 22, false, false));

  bag.add(pointer(stage, {
    move: (p) => {
      const pt = unproj(C, p[0], p[1], D / 2);
      // Map screen y relative to resting frame center for vertical selection
      const topY = P(W / 2, D / 2, H)[1], botY = P(W / 2, D / 2, 0)[1];
      const zFrac = clamp((botY - p[1]) / (botY - topY), 0, 1);
      over = [pt[0], pt[1], zFrac * H];
      retarget(performance.now());
    },
    leave: () => { over = null; retarget(performance.now()); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { maxTilt = v; if (over) retarget(performance.now()); },
    destroy: bag.dispose,
  };
}

export const p39 = {
  name: 'p39',
  means: 'Compact top-hung awning sash over four staggered ventilation louvers.',
  rules: [1, 2, 4, 5, 8, 9],
  range: [32, 46, 60],
  tour: [[200, 122], [200, 188], [200, 218], null],
  mount,
};
export default p39;
