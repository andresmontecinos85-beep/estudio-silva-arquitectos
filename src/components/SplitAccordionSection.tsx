import { useState } from 'react';

export interface SplitAccordionItem {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

interface SplitAccordionSectionProps {
  heading: string;
  eyebrow?: string;
  items: SplitAccordionItem[];
}

export function SplitAccordionSection({
  heading,
  eyebrow,
  items,
}: SplitAccordionSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="section-split-accordion">
      <div className="split-accordion__left">
        <div>
          {eyebrow && <p className="u-eyebrow" style={{ marginBottom: '0.75rem' }}>{eyebrow}</p>}
          <h2 className="u-h2">{heading}</h2>
        </div>

        <div className="split-accordion__list">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={item.number}
                className={`split-accordion__item ${isActive ? 'is-active' : ''}`}
              >
                <button
                  type="button"
                  className="split-accordion__trigger"
                  aria-expanded={isActive}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <span className="split-accordion__badge">{item.number}</span>
                  <span className="split-accordion__title">{item.title}</span>
                </button>

                <div className="split-accordion__panel">
                  <div className="split-accordion__panel-inner">
                    <p className="split-accordion__desc">{item.description}</p>
                  </div>
                </div>

                <span className="split-accordion__progress" aria-hidden="true" />
              </div>
            );
          })}
        </div>
      </div>

      <div className="split-accordion__right">
        {items.map((item, idx) => (
          <img
            key={item.number}
            src={item.image}
            alt={item.imageAlt}
            className={`split-accordion__img ${idx === activeIndex ? 'is-active' : ''}`}
            loading="lazy"
          />
        ))}
      </div>
    </section>
  );
}
