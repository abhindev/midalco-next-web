import HL from '../kernel';

const {
  Cam, clamp, facing, fit, prism, proj, rings, seg, spring, stepS, unproj,
  disposer, mk, pointer, put, reflect, register, solid,
} = HL;

// P-60 Four-panel sliding door: wide 2.5-track frame with outer fixed leaves
// and two center sliding doors that part symmetrically around the pointer.
const W = 148, D = 22, H = 92, FT = 4.4, ST = 5.5, HT = 4.8, LW = 34.5, TK = 3;
const Y_BACK = 4.2, Y_FRONT = 13.8;
const REST_GAP = 10;

function box(g, P, front, x0, x1, y0, y1, z0, z1, r, b) {
  const [ring, inner] = rings(x0, y0, x1, y1, r, b);
  const el = solid(g);
  put(el, prism(P, front, ring, inner, z0, z1));
  return el;
}

function makeLeaf(parent) {
  const g = mk('g', {}, parent);
  const glass = mk('path', { class: 'nf lo' }, g);
  const parts = [solid(g), solid(g), solid(g), solid(g)];
  return { g, glass, parts };
}

function drawLeaf(leaf, P, front, x, y, act) {
  const x0 = x, x1 = x + LW, y0 = y, y1 = y + TK, z0 = ST, z1 = H - HT, t = 3;
  const [lR, lI] = rings(x0, y0, x0 + t, y1, 0.85, 0.5);
  const [bR, bI] = rings(x0, y0, x1, y1, 0.85, 0.5);
  const [tR, tI] = rings(x0, y0, x1, y1, 0.85, 0.5);
  const [rR, rI] = rings(x1 - t, y0, x1, y1, 0.85, 0.5);
  put(leaf.parts[0], prism(P, front, lR, lI, z0 + t, z1 - t));
  put(leaf.parts[1], prism(P, front, bR, bI, z0, z0 + t));
  put(leaf.parts[2], prism(P, front, tR, tI, z1 - t, z1));
  put(leaf.parts[3], prism(P, front, rR, rI, z0 + t, z1 - t));
  leaf.parts.forEach((p) => p.sil.classList.toggle('hi', act));

  const ym = (y0 + y1) / 2;
  leaf.glass.setAttribute(
    'd',
    seg(P(x0 + 8, ym, z0 + 18), P(x1 - 8, ym, z1 - 22)) +
      seg(P(x0 + 12, ym, z0 + 12), P(x0 + 21, ym, z0 + 30)),
  );
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let maxOpen = value;
  const C = Cam(45, 0.5, 1.72);
  fit(C, [[0, 0, 0], [W, D, 0], [W, 0, 0], [0, D, 0], [0, 0, H], [W, D, H]], 200, 168);
  const P = proj(C), front = facing(C);

  const g = mk('g', {}, svg);
  const [baseRing] = rings(0, 0, W, D, 3.2, 1.1);
  reflect(svg, g, P, front, baseRing, 0, 14);

  box(g, P, front, 0, FT, 0, D, ST, H - HT, 1.4, 0.7);
  box(g, P, front, 0, W, 0, D, 0, ST, 2.2, 0.9);
  box(g, P, front, FT, W - FT, Y_BACK + TK + 2, Y_BACK + TK + 3.4, ST, ST + 1.4, 0.4, 0.25);

  const leaves = [makeLeaf(g), makeLeaf(g), makeLeaf(g), makeLeaf(g)];
  const mid = W / 2;
  const xFixedL = FT, xFixedR = W - FT - LW;
  const gapSp = spring(REST_GAP, { eps: 0.08 });
  let act = 2, over = null, drawnGap = NaN, drawnAct = -1;

  box(g, P, front, W - FT, W, 0, D, ST, H - HT, 1.4, 0.7);
  box(g, P, front, 0, W, 0, D, H - HT, H, 2.2, 0.9);

  function render(gap, a) {
    drawLeaf(leaves[0], P, front, xFixedL, Y_BACK, a === 0);
    drawLeaf(leaves[1], P, front, mid - LW - gap / 2, Y_FRONT, a === 1);
    drawLeaf(leaves[2], P, front, mid + gap / 2, Y_FRONT, a === 2);
    drawLeaf(leaves[3], P, front, xFixedR, Y_BACK, a === 3);
  }

  function retarget() {
    if (!over) {
      act = 2;
      gapSp.t = REST_GAP;
      read.textContent = 'rest';
    } else {
      const u = clamp((over[0] - FT) / (W - 2 * FT), 0, 1);
      act = u < 0.25 ? 0 : u < 0.5 ? 1 : u < 0.75 ? 2 : 3;
      const centerDist = Math.abs(u - 0.5) * 2;
      gapSp.t = clamp((1 - centerDist * 0.7) * maxOpen, 4, maxOpen);
      read.textContent = act === 1 || act === 2 ? `leaf ${act + 1} · slide` : `leaf ${act + 1} · fixed`;
    }
    B.wake();
  }

  const B = register(stage, (dt) => {
    const m = stepS(gapSp, dt);
    const gx = Math.round(gapSp.x * 20) / 20;
    if (gx !== drawnGap || act !== drawnAct) {
      drawnGap = gx;
      drawnAct = act;
      render(gx, act);
    }
    return m;
  });
  bag.add(B.unregister);
  render(REST_GAP, act);

  bag.add(pointer(stage, {
    move: (p) => { over = unproj(C, p[0], p[1], H * 0.45); retarget(); },
    leave: () => { over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { maxOpen = v; if (over) retarget(); },
    destroy: bag.dispose,
  };
}

export const p60 = {
  name: 'p60',
  means: 'Four-panel sliding door frame whose center leaves part as the pointer nears the opening.',
  rules: [1, 3, 4, 5, 9],
  range: [24, 48, 64],
  tour: [[148, 172], [200, 166], [254, 158], null],
  mount,
};
export default p60;
