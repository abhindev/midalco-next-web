'use client';
import { useEffect, useRef, useState } from 'react';
import { mountHairline } from '../../lib/hairline/mount';

/**
 * Renders an interactive, pointer-reactive Hairline isometric SVG figure
 * with an optional corner readout showing the active component state.
 */
export default function HairlineFigure({
  figure,
  play = true,
  intensity = 0.5,
  theme = 'light',
  label,
  showReadout = true,
  className = '',
  style,
}) {
  const hostRef = useRef(null);
  const handleRef = useRef(null);
  const [readout, setReadout] = useState('rest');

  useEffect(() => {
    const el = hostRef.current;
    if (!el || !figure) return undefined;
    setReadout('rest');
    const handle = mountHairline(figure, el, {
      play,
      intensity,
      theme,
      label,
      onRead: setReadout,
    });
    handleRef.current = handle;
    return () => {
      handle.destroy();
      handleRef.current = null;
    };
  }, [figure]);

  useEffect(() => {
    handleRef.current?.update({ play, intensity, theme, label });
  }, [play, intensity, theme, label]);

  return (
    <div className={`hl-wrap ${className}`.trim()} style={style}>
      <div ref={hostRef} className="hl-stage" />
      {showReadout && (
        <span className="hl-read mono" aria-hidden="true">
          {readout}
        </span>
      )}
    </div>
  );
}
