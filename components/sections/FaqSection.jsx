import { FAQ_ITEMS } from '../../lib/config';

export default function FaqSection() {
  return (
    <section className="alt" id="faq-section">
      <div className="wrap">
        <span className="eyebrow">Helpful information</span>
        <h2 data-split>Questions before you decide?</h2>
        <div className="faq" id="faq">
          {FAQ_ITEMS.map(([question, answer], i) => (
            <div key={question}>
              <h3>
                <button
                  type="button"
                  className="q"
                  aria-expanded="false"
                  aria-controls={`a${i}`}
                >
                  {question}
                  <i>+</i>
                </button>
              </h3>
              <div className="a" id={`a${i}`} role="region">
                <p>{answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
