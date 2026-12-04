import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FaqItem } from '../data/siteConfig';

interface FaqSectionProps {
  title?: string;
  items: FaqItem[];
}

export function FaqSection({ title = 'Preguntas frecuentes', items }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-faq">
      <div className="container-wide faq-grid">
        <div>
          <p className="u-eyebrow" style={{ marginBottom: '0.75rem' }}>
            Dudas habituales
          </p>
          <h2 className="u-h2">{title}</h2>
        </div>

        <div className="faq-list">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <Plus size={20} strokeWidth={1.6} className="faq-plus" aria-hidden="true" />
                </button>
                <div className="faq-panel">
                  <div className="faq-panel__inner">
                    <p className="faq-answer">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
