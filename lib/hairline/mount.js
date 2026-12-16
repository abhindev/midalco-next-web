import HL from './kernel';

const NS = 'http://www.w3.org/2000/svg';
const mounted = new WeakMap();

function mapRange(range, intensity) {
  const t = HL.clamp(typeof intensity === 'number' ? intensity : 0.5, 0, 1);
  if (!Array.isArray(range) || range.length < 3) return t;
  const [a, b, c] = range;
  return t <= 0.5 ? HL.lerp(a, b, t * 2) : HL.lerp(b, c, (t - 0.5) * 2);
}

/**
 * Mounts a Hairline figure spec onto a DOM container element, injecting the
 * Hairline stylesheet once, managing the tour loop, and forwarding read-out updates.
 */
export function mountHairline(spec, el, options = {}) {
  if (typeof document === 'undefined' || !el) return { update() {}, destroy() {} };
  mounted.get(el)?.();

  const opts = { ...options };
  const doc = el.ownerDocument;
  const root = el.getRootNode();
  HL.inject(root.nodeType === 9 || 'host' in root ? root : doc);

  const owned = new Set();
  const attr = (name, value) => {
    if (!owned.has(name) && el.hasAttribute(name)) return;
    if (value === null) {
      el.removeAttribute(name);
      owned.delete(name);
    } else {
      el.setAttribute(name, value);
      owned.add(name);
    }
  };
  const dress = () => {
    attr('data-hairline-theme', opts.theme === 'light' || opts.theme === 'dark' ? opts.theme : null);
    attr(
      'aria-label',
      el.hasAttribute('aria-labelledby')
        ? null
        : typeof opts.label === 'string'
          ? opts.label
          : spec.means || spec.name,
    );
  };
  attr('data-hairline', spec.name);
  attr('role', 'img');
  dress();

  const svg = doc.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 400 320');
  svg.setAttribute('aria-hidden', 'true');
  el.appendChild(svg);

  let text = null;
  let playing = null;
  const read = {
    get textContent() {
      return text;
    },
    set textContent(nextVal) {
      const next = nextVal ?? '';
      if (next === text) return;
      text = next;
      if (typeof opts.onRead === 'function') opts.onRead(next);
    },
  };

  let value = mapRange(spec.range, opts.intensity);
  playing = opts.play === true ? HL.tour(el, spec.tour ?? HL.LAP) : null;

  let engine;
  try {
    engine = spec.mount({ stage: el, svg, read }, value);
  } catch (err) {
    playing?.stop();
    throw err;
  }
  if (text === null) read.textContent = 'rest';

  let dead = false;
  const destroy = () => {
    if (dead) return;
    dead = true;
    if (mounted.get(el) === destroy) mounted.delete(el);
    playing?.stop();
    playing = null;
    engine.destroy();
    svg.remove();
    for (const name of owned) el.removeAttribute(name);
    owned.clear();
  };
  mounted.set(el, destroy);

  return {
    update(next = {}) {
      if (dead) return;
      for (const k in next) {
        if (next[k] === undefined) delete opts[k];
        else opts[k] = next[k];
      }
      const nextVal = mapRange(spec.range, opts.intensity);
      if (nextVal !== value) {
        value = nextVal;
        engine.set(nextVal);
      }
      const wantPlay = opts.play === true;
      if (wantPlay !== !!playing) {
        playing?.stop();
        playing = wantPlay ? HL.tour(el, spec.tour ?? HL.LAP) : null;
      }
      dress();
    },
    destroy,
  };
}
