import Reveal from '../components/Reveal';
import SocialLinks from '../components/SocialLinks';
import { CONTACT_EMAIL, MEDIA_KIT_URL } from '../data/partners';

const copy = {
  en: {
    eyebrow: 'Contact',
    title: 'Partnerships & Enquiries',
    intro: 'For sponsorship, media or event enquiries, please get in touch by email.',
    emailLabel: 'Email',
    socialLabel: 'Follow',
    mediaKitLabel: 'Media kit',
    mediaKit: 'Download PDF',
    areasTitle: 'Partnership opportunities',
    areas: [
      ['On-kart & race-suit branding', 'Logo placement on the kart, race suit and helmet, seen at every event and in every photo.'],
      ['Content & social media', 'Race-weekend coverage and behind-the-scenes content across Instagram and TikTok.'],
      ['Events & hospitality', 'Track visits, guest experiences and appearances for your team or clients.'],
    ],
  },
  ro: {
    eyebrow: 'Contact',
    title: 'Parteneriate și solicitări',
    intro: 'Pentru sponsorizări, presă sau evenimente, vă rugăm să ne scrieți pe email.',
    emailLabel: 'Email',
    socialLabel: 'Urmărește',
    mediaKitLabel: 'Media kit',
    mediaKit: 'Descarcă PDF',
    areasTitle: 'Oportunități de parteneriat',
    areas: [
      ['Branding pe kart și combinezon', 'Logo pe kart, combinezon și cască, vizibil la fiecare eveniment și în fiecare fotografie.'],
      ['Conținut și social media', 'Acoperire din weekendurile de cursă și conținut din culise pe Instagram și TikTok.'],
      ['Evenimente și ospitalitate', 'Vizite la circuit, experiențe pentru invitați și apariții pentru echipa sau clienții dumneavoastră.'],
    ],
  },
};

export default function ContactPage({ language = 'en' }) {
  const t = copy[language] ?? copy.en;
  return (
    <main>
      <section className="page-hero" style={{ '--hero-img': 'url(/images/2026/hero-prejmer.jpg)' }}>
        <div className="container">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="page-title">{t.title}</h1>
          <p className="page-intro">{t.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-card">
            <span className="footer-label">{t.emailLabel}</span>
            <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <span className="footer-label">{t.socialLabel}</span>
            <SocialLinks />
            <span className="footer-label">{t.mediaKitLabel}</span>
            <a className="btn btn-primary btn-sm media-kit-btn" href={MEDIA_KIT_URL} download>{t.mediaKit} ↓</a>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="sub-title">{t.areasTitle}</h2>
            <ul className="offer-list">
              {t.areas.map(([title, desc]) => (
                <li key={title}><strong>{title}</strong><p>{desc}</p></li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
