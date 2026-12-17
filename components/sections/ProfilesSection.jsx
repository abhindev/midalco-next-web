import { PROFILE_SYSTEMS } from '../../lib/config';

const ORDER = ['T-62', 'T-60', 'P-60', 'P-55', 'P-39'];
const ORDERED_PROFILES = [...PROFILE_SYSTEMS].sort(
  (a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id),
);

export default function ProfilesSection() {
  return (
    <section className="alt" id="profiles">
      <div className="wrap">
        <span className="eyebrow">PlastOne profile range</span>
        <h2 data-split>Different ways to configure an opening.</h2>
        <p style={{ maxWidth: '520px', margin: '24px 0 48px', color: '#333' }}>
          The suitable series depends on the opening size, layout and required operation. Final selection follows site measurement and catalogue confirmation.
        </p>
        <div id="rows">
          {ORDERED_PROFILES.map((p) => (
            <div className="row" key={p.id}>
              <b>{p.id}</b>
              <div>
                <div className="mono">{p.cat}</div>
              </div>
              <div className="c">{p.cf}</div>
              <a href="#contact" data-enq={p.id}>
                Enquire ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
