import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import SocialVideos from '../components/SocialVideos';
import { nextEvent, SEASON_YEAR } from '../data/season';
import { MEDIA_KIT_URL, partners } from '../data/partners';

const copy = {
  en: {
    eyebrow: 'Karting Driver · Romania',
    tagline: 'KZ2 driver in the Romanian Karting Masters. Racing in Romania and across Europe.',
    ctaSeason: `${SEASON_YEAR} Season`,
    ctaPartner: 'Partner with us',
    nextRace: 'Next race',
    seasonDone: `${SEASON_YEAR} calendar to be announced`,
    stats: [
      { value: '2024', label: 'Karting debut' },
      { value: 'KZ2', label: 'Current category' },
      { value: 'P3', label: 'KZ2 class, Prejmer heat' },
      { value: '2', label: 'International events' },
    ],
    profileEyebrow: 'Profile',
    profileTitle: 'The Driver',
    bio: [
      'Alexandru Radita is a Romanian karting driver competing in KZ2, the gearbox category, in the Romanian Karting Masters. He drove a kart for the first time in February 2024, aged 12, and within months was among the fastest drivers in local competition.',
      'Following a professional test camp in the summer of 2024 and a year of sprint racing, he joined a competitive team in June 2025. An intensive programme of five test days a week prepared him for his debut in Rotax Max Challenge Romania, where he finished eighth in his first Final and took a best result of sixth overall at Round 4.',
      'In early 2026 he made his international debut in Italy, stepping up to the senior categories at the ROK Winter Trophy in Lonato and the RMC Central & Eastern Europe round in Jesolo, where the Senior MAX field numbered 76 drivers. After a break from racing to focus on his school exams, he returned in the autumn with a step up to KZ2 and a new championship. At Round 6 of the Romanian Karting Masters in Prejmer he showed front-running pace, leading part of a race and finishing third in class in Heat 2.',
      'His focus is steady development, measurable progress and long-term partnerships that support the next stage of his career.',
    ],
    facts: [
      ['Nationality', 'Romanian'],
      ['Age', '15'],
      ['Category', 'KZ2'],
      ['Championship', 'Karting Masters'],
    ],
    careerEyebrow: 'Career',
    careerTitle: 'Season by Season',
    seasons: [
      {
        year: '2024',
        title: 'Foundations',
        items: [
          ['February', 'First laps', 'First time in a kart, aged 12. Weekly sessions and rapid progress up the local leaderboards.'],
          ['Summer', 'Professional test camp', 'A five-day programme with experienced drivers and coaches. First experience of a professional team environment.'],
          ['Autumn – Spring', 'Sprint racing', 'A full year of rental and sprint competition to build racecraft and consistency.'],
        ],
      },
      {
        year: '2025',
        title: 'Competitive Debut',
        items: [
          ['June', 'Team signing', 'Joins a competitive team after a test, followed by a five-day-a-week summer test programme.'],
          ['Summer', 'RMC Romania debut', 'Round 3, Junior MAX. Qualifies P12 of 15 and finishes P8 in his first Final.'],
          ['Autumn', 'Best result: P6', 'Qualifies P6 and finishes sixth overall at Round 4, then completes Round 6 in October.'],
        ],
      },
      {
        year: '2026',
        title: 'Step Up to KZ2',
        items: [
          ['February', 'ROK Winter Trophy', 'First international event and Senior ROK debut, at South Garda Karting in Lonato, Italy.'],
          ['March', 'RMC Central & Eastern Europe', 'Jesolo, Italy. Senior MAX debut in a 76-driver field, with P11 in his fourth heat.'],
          ['Spring – Summer', 'Exam break', 'Time away from racing to focus on school exams.'],
          ['October', 'KZ2 · Karting Masters, Prejmer', 'Returns in the gearbox category and a new championship. Leads part of a race and finishes third in class in Heat 2.'],
        ],
      },
    ],
    galleryEyebrow: 'Gallery',
    galleryTitle: 'On Track',
    partnersEyebrow: 'Partners',
    partnersTitle: 'Supported By',
    partnersLink: 'View all partners',
    ctaTitle: 'Partnerships',
    ctaBody: `Partnership opportunities for the ${SEASON_YEAR} season are open, from on-kart branding to content and hospitality.`,
    ctaButton: 'Get in touch',
    mediaKit: 'Media kit (PDF)',
  },
  ro: {
    eyebrow: 'Pilot de karting · România',
    tagline: 'Pilot KZ2 în Romanian Karting Masters. Curse în România și în Europa.',
    ctaSeason: `Sezonul ${SEASON_YEAR}`,
    ctaPartner: 'Devino partener',
    nextRace: 'Următoarea cursă',
    seasonDone: `Calendar ${SEASON_YEAR} în curs de anunțare`,
    stats: [
      { value: '2024', label: 'Debut în karting' },
      { value: 'KZ2', label: 'Categoria actuală' },
      { value: 'P3', label: 'Clasa KZ2, manșă Prejmer' },
      { value: '2', label: 'Evenimente internaționale' },
    ],
    profileEyebrow: 'Profil',
    profileTitle: 'Pilotul',
    bio: [
      'Alexandru Radita este un pilot român de karting care concurează în KZ2, categoria cu cutie de viteze, în Romanian Karting Masters. A condus pentru prima dată un kart în februarie 2024, la 12 ani, iar în doar câteva luni se număra printre cei mai rapizi piloți din competițiile locale.',
      'După un test camp profesionist în vara lui 2024 și un an de curse sprint, s-a alăturat unei echipe competitive în iunie 2025. Un program intens, cu cinci zile de teste pe săptămână, l-a pregătit pentru debutul în Rotax Max Challenge România, unde a terminat pe locul opt în prima sa finală și a obținut cel mai bun rezultat, locul șase la general, în etapa 4.',
      'La începutul lui 2026 a debutat internațional în Italia, trecând la categoriile de seniori la ROK Winter Trophy de la Lonato și la etapa RMC Central & Eastern Europe de la Jesolo, unde grila Senior MAX a numărat 76 de piloți. După o pauză dedicată examenelor școlare, a revenit în toamnă cu un pas important: trecerea la KZ2 și un campionat nou. La etapa 6 a Romanian Karting Masters, la Prejmer, a arătat un ritm de top, a condus o parte dintr-o cursă și a terminat pe locul trei în clasă în Manșa 2.',
      'Se concentrează pe o dezvoltare constantă, progres măsurabil și parteneriate pe termen lung care să susțină următoarea etapă a carierei.',
    ],
    facts: [
      ['Naționalitate', 'Română'],
      ['Vârstă', '15'],
      ['Categorie', 'KZ2'],
      ['Campionat', 'Karting Masters'],
    ],
    careerEyebrow: 'Carieră',
    careerTitle: 'Sezon cu sezon',
    seasons: [
      {
        year: '2024',
        title: 'Primii pași',
        items: [
          ['Februarie', 'Primele tururi', 'Prima experiență într-un kart, la 12 ani. Sesiuni săptămânale și progres rapid în clasamentele locale.'],
          ['Vara', 'Test camp profesionist', 'Un program de cinci zile alături de piloți și antrenori experimentați. Primul contact cu un mediu de echipă profesionist.'],
          ['Toamnă – primăvară', 'Curse sprint', 'Un an întreg de curse de închiriere și sprint pentru a-și dezvolta tehnica de cursă și constanța.'],
        ],
      },
      {
        year: '2025',
        title: 'Debut competițional',
        items: [
          ['Iunie', 'Semnarea cu echipa', 'Se alătură unei echipe competitive după un test, urmat de un program de vară cu cinci zile de teste pe săptămână.'],
          ['Vara', 'Debut în RMC România', 'Etapa 3, Junior MAX. Se califică pe P12 din 15 și termină pe P8 în prima sa finală.'],
          ['Toamnă', 'Cel mai bun rezultat: P6', 'Se califică pe P6 și termină pe locul șase la general în etapa 4, apoi încheie etapa 6 în octombrie.'],
        ],
      },
      {
        year: '2026',
        title: 'Trecerea la KZ2',
        items: [
          ['Februarie', 'ROK Winter Trophy', 'Primul eveniment internațional și debut în Senior ROK, la South Garda Karting, Lonato, Italia.'],
          ['Martie', 'RMC Central & Eastern Europe', 'Jesolo, Italia. Debut în Senior MAX, într-o grilă de 76 de piloți, cu P11 în a patra manșă.'],
          ['Primăvară – vară', 'Pauză pentru examene', 'O perioadă departe de curse, dedicată examenelor școlare.'],
          ['Octombrie', 'KZ2 · Karting Masters, Prejmer', 'Revine în categoria cu cutie de viteze și într-un campionat nou. Conduce o parte dintr-o cursă și termină pe locul trei în clasă în Manșa 2.'],
        ],
      },
    ],
    galleryEyebrow: 'Galerie',
    galleryTitle: 'Pe circuit',
    partnersEyebrow: 'Parteneri',
    partnersTitle: 'Susținut de',
    partnersLink: 'Toți partenerii',
    ctaTitle: 'Parteneriate',
    ctaBody: `Oportunitățile de parteneriat pentru sezonul ${SEASON_YEAR} sunt deschise, de la branding pe kart la conținut și ospitalitate.`,
    ctaButton: 'Contactează-ne',
    mediaKit: 'Media kit (PDF)',
  },
};

const gallery = [
  { src: '/images/2026/battle-1.jpg', alt: 'Wheel-to-wheel in KZ2 at Prejmer', wide: true },
  { src: '/images/2026/cockpit.jpg', alt: 'In the cockpit before a session' },
  { src: '/images/2026/kz2-pan.jpg', alt: 'Through the corner at Prejmer' },
  { src: '/images/2026/kz2-side.jpg', alt: 'KZ2 kart #550 at speed', wide: true },
  { src: '/images/2026/helmet-paddock.jpg', alt: 'In the paddock', wide: true },
  { src: '/images/2026/battle-2.jpg', alt: 'Racing side by side' },
  { src: '/images/2026/paddock.jpg', alt: 'Heading out of the paddock' },
  { src: '/images/2026/pan-902.jpg', alt: 'On track in testing' },
  { src: '/images/2026/kz2-exit.jpg', alt: 'Accelerating out of a corner' },
];

export default function HomePage({ language = 'en' }) {
  const t = copy[language] ?? copy.en;
  const upcoming = nextEvent();

  return (
    <main className="home">
      <section className="hero">
        <video className="hero-media" src="/videos/hero-grid.mp4" poster="/images/2026/hero-grid-poster.jpg" autoPlay muted loop playsInline preload="auto" aria-label="Alexandru Radita in his KZ2 kart on the grid" />
        <div className="hero-shade" />
        <div className="hero-inner container">
          <Reveal className="hero-text">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="hero-name">
              Alexandru<span>Radita</span>
            </h1>
            <p className="hero-tagline">{t.tagline}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/calendar">{t.ctaSeason}</Link>
              <Link className="btn btn-ghost" to="/contact">{t.ctaPartner}</Link>
            </div>
          </Reveal>
          <Link className="hero-chip" to="/calendar">
            {upcoming ? (
              <>
                <span className="chip-label">{t.nextRace}</span>
                <span className="chip-value">{upcoming.name}</span>
                <span className="chip-meta">{upcoming.date} · {upcoming.location}</span>
              </>
            ) : (
              <span className="chip-value">{t.seasonDone}</span>
            )}
          </Link>
        </div>
      </section>

      <section className="stat-strip">
        <div className="container stat-grid">
          {t.stats.map((stat, i) => (
            <Reveal key={stat.label} className="stat" delay={i * 0.08}>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" id="profile">
        <div className="container profile-grid">
          <Reveal>
            <p className="eyebrow">{t.profileEyebrow}</p>
            <h2 className="section-title">{t.profileTitle}</h2>
            <div className="bio">
              {t.bio.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </Reveal>
          <Reveal className="fact-card" delay={0.1}>
            <img src="/images/2026/team-grid.jpg" alt="Alexandru Radita with his team on the grid" />
            <dl>
              {t.facts.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{t.careerEyebrow}</p>
            <h2 className="section-title">{t.careerTitle}</h2>
          </Reveal>
          <div className="seasons">
            {t.seasons.map((season, i) => (
              <Reveal key={season.year} className="season" delay={i * 0.08}>
                <div className="season-head">
                  <span className="season-year">{season.year}</span>
                  <span className="season-title">{season.title}</span>
                </div>
                <ol className="season-items">
                  {season.items.map(([when, title, desc]) => (
                    <li key={title}>
                      <span className="item-when">{when}</span>
                      <span className="item-title">{title}</span>
                      <p className="item-desc">{desc}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{t.galleryEyebrow}</p>
            <h2 className="section-title">{t.galleryTitle}</h2>
          </Reveal>
          <div className="gallery">
            {gallery.map((img) => (
              <figure key={img.src} className={img.wide ? 'wide' : ''}>
                <img src={img.src} alt={img.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <SocialVideos language={language} />

      <section className="section">
        <div className="container">
          <div className="section-head-row">
            <Reveal>
              <p className="eyebrow">{t.partnersEyebrow}</p>
              <h2 className="section-title">{t.partnersTitle}</h2>
            </Reveal>
            <Link className="text-link" to="/partners">{t.partnersLink} →</Link>
          </div>
          <div className="logo-wall">
            {partners.map((partner) => (
              <a key={partner.name} href={partner.website} target="_blank" rel="noreferrer" className="logo-tile">
                <img src={partner.image} alt={partner.name} loading="lazy" />
              </a>
            ))}
          </div>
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
