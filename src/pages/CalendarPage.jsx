import Reveal from '../components/Reveal';
import { events, isFinished, pastSeasons, SEASON_YEAR } from '../data/season';

const copy = {
  en: {
    eyebrow: 'Season',
    title: `${SEASON_YEAR} Season`,
    intro: `Competing in KZ2, the gearbox category. The ${SEASON_YEAR} calendar will be published here once confirmed.`,
    tbaLabel: 'Calendar',
    tba: 'Dates to be announced',
    tbaBody: 'Event dates and venues will follow once the championship calendars are released.',
    round: 'Rd',
    finished: 'Completed',
    scheduled: 'Upcoming',
    pastTitle: (year) => `${year} Results`,
    disclaimer: 'Calendar subject to change.',
  },
  ro: {
    eyebrow: 'Sezon',
    title: `Sezonul ${SEASON_YEAR}`,
    intro: `Concurează în KZ2, categoria cu cutie de viteze. Calendarul ${SEASON_YEAR} va fi publicat aici după confirmare.`,
    tbaLabel: 'Calendar',
    tba: 'Date în curs de anunțare',
    tbaBody: 'Datele și circuitele vor fi anunțate după publicarea calendarelor oficiale.',
    round: 'Et',
    finished: 'Încheiat',
    scheduled: 'Urmează',
    pastTitle: (year) => `Rezultate ${year}`,
    disclaimer: 'Calendarul poate suferi modificări.',
  },
};

export default function CalendarPage({ language = 'en' }) {
  const t = copy[language] ?? copy.en;

  return (
    <main>
      <section className="page-hero" style={{ '--hero-img': 'url(/images/2026/kz2-pan.jpg)' }}>
        <div className="container">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="page-title">{t.title}</h1>
          <p className="page-intro">{t.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {events.length === 0 ? (
            <Reveal className="tba-panel">
              <span className="footer-label">{t.tbaLabel}</span>
              <h2 className="tba-title">{t.tba}</h2>
              <p>{t.tbaBody}</p>
            </Reveal>
          ) : (
            <>
              <ol className="race-list">
                {events.map((event, i) => {
                  const done = isFinished(event);
                  return (
                    <Reveal as="li" key={event.key} className={`race${done ? ' done' : ''}`} delay={Math.min(i, 6) * 0.03}>
                      <div className="race-row">
                        <span className="race-round">{t.round} {String(i + 1).padStart(2, '0')}</span>
                        <span className="race-date">{event.date}</span>
                        <span className="race-name">{event.name}<small>{event.location} · {event.country}</small></span>
                        <span className={`race-status${done ? '' : ' upcoming'}`}>{done ? t.finished : t.scheduled}</span>
                        <span />
                      </div>
                    </Reveal>
                  );
                })}
              </ol>
              <p className="fine-print">{t.disclaimer}</p>
            </>
          )}
        </div>
      </section>

      {pastSeasons.map((season, si) => (
        <section key={season.year} className={`section${si % 2 === 0 ? ' section-alt' : ''}`}>
          <div className="container">
            <Reveal>
              <h2 className="section-title">{t.pastTitle(season.year)}</h2>
            </Reveal>
            <ol className="race-list past-list">
              {season.events.map((event) => {
                const results = event.results[language] ?? event.results.en;
                return (
                  <Reveal as="li" key={event.key} className="race done">
                    <div className="race-row past-row">
                      <span className="race-date">{event.date}</span>
                      <span className="race-name">{event.name}<small>{event.location ? `${event.location} · ` : ''}{event.country}</small></span>
                      <span className="race-status">{event.category}</span>
                    </div>
                    <ul className="race-results">
                      {results.map((r) => <li key={r}>{r}</li>)}
                    </ul>
                  </Reveal>
                );
              })}
            </ol>
          </div>
        </section>
      ))}
    </main>
  );
}
