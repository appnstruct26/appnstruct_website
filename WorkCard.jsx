import React from 'react';
import { ExternalLink, Instagram } from 'lucide-react';
import './WorkCard.css';

export function WorkCard({ product }) {
  const { number, name, logoSrc, logoAlt, websiteUrl, instagramUrl } = product;

  return (
    <article className="glass-card work-card">
      <div className="work-card__logo-stage">
        <img
          src={logoSrc}
          alt={logoAlt}
          className="work-card__logo"
          loading="lazy"
        />
      </div>

      <div className="work-card__body">
        <div className="work-card__header">
          <span className="work-card__index">{number}</span>
          <h3 className="work-card__title">{name}</h3>
        </div>

        <div className="work-card__actions">
          {websiteUrl && (
            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="work-card__link work-card__link--website"
              aria-label={`Visit ${name} website (opens in a new tab)`}
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span>Visit Website</span>
            </a>
          )}

          {instagramUrl && (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="work-card__link work-card__link--instagram"
              aria-label={`Visit ${name} Instagram (opens in a new tab)`}
            >
              <Instagram size={16} aria-hidden="true" />
              <span>Instagram</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
