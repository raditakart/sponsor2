import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { MEDIA_KIT_URL, partners } from '../data/partners';
import { SEASON_YEAR } from '../data/season';

const copy = {
  en: {
    eyebrow: 'Partners',
    title: 'Official Partners',
    intro: "The companies supporting Alexandru Radita's racing programme.",
    visit: 'Visit website',
    ctaTitle: 'Become a Partner',
    ctaBody: `Partnership opportunities for the ${SEASON_YEAR} season are now open.`,
    ctaButton: 'Get in touch',
    mediaKit: 'Media kit (PDF)',
  },
  ro: {
    eyebrow: 'Parteneri',
    title: 'Parteneri oficiali',
    intro: 'Companiile care susțin programul de curse al lui Alexandru Radita.',
    visit: 'Vizitează site-ul',
    ctaTitle: 'Devino partener',
    ctaBody: `Oportunitățile de parteneriat pentru sezonul ${SEASON_YEAR} sunt deschise.`,
    ctaButton: 'Contactează-ne',
    mediaKit: 'Media kit (PDF)',
  },
};

export default function PartnersPage({ language = 'en' }) {
  const t = copy[language] ?? copy.en;
  return (
    <main>
      <section className="page-hero" style={{ '--hero-img': 'url(/images/2026/team-grid.jpg)' }}>
        <div className="container">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="page-title">{t.title}</h1>
          <p className="page-intro">{t.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container partner-grid">
          {partners.map((partner, i) => (
            <Reveal key={partner.name} className="partner-card" delay={i * 0.08}>
              <div className="logo-tile">
                <img src={partner.image} alt={partner.name} loading="lazy" />
              </div>
              <h2>{partner.name}</h2>
              <p>{partner.description[language] ?? partner.description.en}</p>
              <a className="text-link" href={partner.website} target="_blank" rel="noreferrer">{t.visit} →</a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2 className="section-title">{t.ctaTitle}</h2>
            <p>{t.ctaBody}</p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-ghost" href={MEDIA_KIT_URL} download>{t.mediaKit} ↓</a>
            <Link className="btn btn-primary" to="/contact">{t.ctaButton}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
