'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE_SYSTEMS, SYSTEM_IMAGES } from '../../lib/config';
import { SYSTEM_FIGURES } from '../../lib/hairline/figures';
import HairlineFigure from '../hairline/HairlineFigure';

const TABS = [
  ['all', 'All systems'],
  ['sliding', 'Sliding'],
  ['casement', 'Casement'],
  ['doors', 'Doors'],
  ['compact', 'Compact'],
];

export default function ConfigsSection() {
  const [cat, setCat] = useState('all');
  const [curId, setCurId] = useState('T-62');
  const [viewMode, setViewMode] = useState('hairline');
  const visRef = useRef(null);
  const piRef = useRef(null);

  const visibleSystems = useMemo(
    () => (cat === 'all' ? PROFILE_SYSTEMS : PROFILE_SYSTEMS.filter((p) => p.c.includes(cat))),
    [cat],
  );
  const cur = useMemo(
    () => PROFILE_SYSTEMS.find((p) => p.id === curId) || PROFILE_SYSTEMS[0],
    [curId],
  );

  useEffect(() => {
    if (!visibleSystems.some((p) => p.id === curId) && visibleSystems[0]) {
      setCurId(visibleSystems[0].id);
    }
  }, [visibleSystems, curId]);

  const selectSystem = (nextId) => {
    if (nextId === curId) return;
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    const targets = [visRef.current, piRef.current].filter(Boolean);
    if (reduced || !targets.length) {
      setCurId(nextId);
      return;
    }
    gsap.killTweensOf(targets);
    gsap.to(targets, {
      opacity: 0,
      x: -24,
      duration: 0.24,
      ease: 'power2.in',
      onComplete: () => {
        setCurId(nextId);
        gsap.fromTo(
          targets,
          { opacity: 0, x: 24 },
          { opacity: 1, x: 0, duration: 0.45, ease: 'power3.out' },
        );
      },
    });
  };

  const handleEnquire = () => {
    const prod = document.querySelector('[name=prod]');
    const details = document.querySelector('[name=d]');
    if (prod) prod.value = 'Profile systems';
    if (details) {
      details.value = `Enquiry about ${cur.id}. ${details.value.replace(/^Enquiry about [^.]*\. /, '')}`;
    }
  };

  const imgSrc = SYSTEM_IMAGES[cur.id];
  const figure = SYSTEM_FIGURES[cur.id];

  return (
    <section className="solid" id="configs">
      <div className="wrap">
        <span className="eyebrow">Product configurations</span>
        <h2 data-split>Find a system for your space.</h2>
        <p style={{ maxWidth: '460px', marginTop: '24px', color: '#333' }}>
          These are catalogue-based starting points. Exact availability depends on the selected profile series and the opening requirements.
        </p>

        <div className="tabs" role="tablist" aria-label="System categories">
          {TABS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={cat === id}
              className={`tab${cat === id ? ' on' : ''}`}
              onClick={() => setCat(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="show">
          <div className="vis" id="vis" ref={visRef}>
            {imgSrc && (
              <div className="vis-bar" role="group" aria-label="Visual mode">
                <button
                  type="button"
                  className={viewMode === 'hairline' ? 'on' : ''}
                  onClick={() => setViewMode('hairline')}
                >
                  Interactive
                </button>
                <button
                  type="button"
                  className={viewMode === 'photo' ? 'on' : ''}
                  onClick={() => setViewMode('photo')}
                >
                  Photo
                </button>
              </div>
            )}

            {viewMode === 'photo' && imgSrc ? (
              <img src={imgSrc} alt={`${cur.id} — ${cur.t}`} />
            ) : (
              <HairlineFigure
                figure={figure}
                play
                theme="light"
                label={`${cur.id} ${cur.t} interactive isometric diagram`}
              />
            )}

            {viewMode === 'photo' && imgSrc && (
              <small>CATALOGUE REFERENCE</small>
            )}
          </div>

          <div className="info" id="info">
            <div className="pl" id="pl">
              {visibleSystems.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={p.id === cur.id ? 'on' : ''}
                  onClick={() => selectSystem(p.id)}
                >
                  {p.id}
                </button>
              ))}
            </div>
            <div id="pi" ref={piRef}>
              <span className="mono">{cur.cat}</span>
              <h3>
                {cur.id} · {cur.t}
              </h3>
              <p>{cur.d}</p>
              <a className="btn" href="#contact" onClick={handleEnquire}>
                Enquire about {cur.id} ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
