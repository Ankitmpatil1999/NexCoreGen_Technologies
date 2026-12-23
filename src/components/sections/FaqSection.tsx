import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/faq';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const FaqSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => ({
    [FAQ_ITEMS[0]?.id ?? 'services-scope']: true,
  }));
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="faq" className="cd-chapter cd-chap-faq" aria-labelledby="faq-heading">
      <div
        ref={ref}
        className={`cd-wrap cd-faq-split reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <div>
          <div className="cd-eyebrow">Frequently Asked Questions</div>
          <h2 id="faq-heading" className="cd-h2">
            Clear answers before <em>we begin.</em>
          </h2>
          <p className="cd-lead">
            Key details on how we scope custom software, schedule product demos, and support
            launches.
          </p>
        </div>

        <div className="cd-faq-list">
          {FAQ_ITEMS.map((item) => {
            const isOpen = Boolean(openIds[item.id]);
            return (
              <div key={item.id} className={`cd-faq-item ${isOpen ? 'is-open' : ''}`}>
                <h3 style={{ margin: 0, fontSize: 'inherit', fontWeight: 'inherit' }}>
                  <button
                    type="button"
                    className="cd-faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                  >
                    <ChevronRight className="cd-faq-chevron" aria-hidden="true" />
                    <span>{item.question}</span>
                  </button>
                </h3>
                {isOpen && (
                  <div id={`faq-panel-${item.id}`} className="cd-faq-ans">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
