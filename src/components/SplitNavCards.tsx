import { Link } from 'react-router-dom';

export interface SplitNavItem {
  eyebrow: string;
  title: string;
  ctaLabel: string;
  to: string;
  image: string;
}

interface SplitNavCardsProps {
  left: SplitNavItem;
  right: SplitNavItem;
}

export function SplitNavCards({ left, right }: SplitNavCardsProps) {
  return (
    <section className="section-split-nav">
      {[left, right].map((card) => (
        <Link key={card.to} to={card.to} className="split-nav-card group-hover-underline">
          <img src={card.image} alt={card.title} loading="lazy" />
          <div className="split-nav-card__scrim" aria-hidden="true" />
          <div className="split-nav-card__content">
            <span className="split-nav-card__eyebrow">{card.eyebrow}</span>
            <h2 className="u-h2">{card.title}</h2>
            <span className="u-underline-link">
              <span>{card.ctaLabel}</span>
              <span className="u-underline-bar" />
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
}
