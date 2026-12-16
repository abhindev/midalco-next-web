'use client';
import { assembly } from '../../lib/hairline/figures';
import HairlineFigure from '../hairline/HairlineFigure';

export default function ProcessSection() {
  return (
    <section className="alt">
      <div className="wrap">
        <span className="eyebrow">How we work</span>
        <h2 data-split>From first conversation to final fitting.</h2>
        <div className="proc">
          <div className="tl" id="tl">
            <i id="pg"></i>
            <div className="st">
              <span className="mono">Step 01</span>
              <h3>Initial discussion</h3>
              <p>Review the project scope, location, and required openings.</p>
            </div>
            <div className="st">
              <span className="mono">Step 02</span>
              <h3>Site measurement</h3>
              <p>Measure each masonry opening on site before specifying.</p>
            </div>
            <div className="st">
              <span className="mono">Step 03</span>
              <h3>Profile selection</h3>
              <p>Match PlastOne series and track layouts to each room.</p>
            </div>
            <div className="st">
              <span className="mono">Step 04</span>
              <h3>Quotation</h3>
              <p>Confirm profile series, glass spec, and project schedule.</p>
            </div>
            <div className="st">
              <span className="mono">Step 05</span>
              <h3>Fitting</h3>
              <p>Coordinate delivery, installation, and final sealing.</p>
            </div>
          </div>

          <div className="proc-vis">
            <div className="proc-card">
              <HairlineFigure
                figure={assembly}
                play
                theme="light"
                label="Exploded uPVC opening assembly from wall aperture to outer frame, glazing, sash and seal"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
