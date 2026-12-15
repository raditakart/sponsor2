import { useEffect, useState } from 'react';
import { HashRouter, Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CalendarPage from './pages/CalendarPage';
import PartnersPage from './pages/PartnersPage';
import ContactPage from './pages/ContactPage';
import LegacyProposalPage from './pages/LegacyProposalPage';
import { CONTACT_EMAIL } from './data/partners';
import SocialLinks from './components/SocialLinks';

const navCopy = {
  en: { home: 'Driver', season: 'Season', partners: 'Partners', contact: 'Contact', cta: 'Partner with us', menu: 'Menu', close: 'Close', rights: 'All rights reserved.', enquiries: 'Partnership enquiries' },
  ro: { home: 'Pilot', season: 'Sezon', partners: 'Parteneri', contact: 'Contact', cta: 'Devino partener', menu: 'Meniu', close: 'Închide', rights: 'Toate drepturile rezervate.', enquiries: 'Parteneriate' },
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Navbar({ language, onLanguageChange }) {
  const t = navCopy[language];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const link = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`;

  return (
    <header className={`site-nav${scrolled || open ? ' solid' : ''}${open ? ' open' : ''}`}>
      <div className="container nav-inner">
        <Link className="brand" to="/">
          <img src="/images/logo-mark.png" alt="" aria-hidden="true" />
          <span>Alexandru <strong>Radita</strong></span>
        </Link>

        <nav className="nav-links" aria-label="Main">
          <NavLink className={link} to="/" end>{t.home}</NavLink>
          <NavLink className={link} to="/calendar">{t.season}</NavLink>
          <NavLink className={link} to="/partners">{t.partners}</NavLink>
          <NavLink className={link} to="/contact">{t.contact}</NavLink>
        </nav>

        <div className="nav-right">
          <div className="lang-toggle" role="group" aria-label="Language">
            {['en', 'ro'].map((code) => (
              <button key={code} type="button" className={language === code ? 'on' : ''} onClick={() => onLanguageChange(code)}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <Link className="btn btn-primary btn-sm nav-cta" to="/contact">{t.cta}</Link>
          <button type="button" className="nav-burger" aria-expanded={open} aria-label={open ? t.close : t.menu} onClick={() => setOpen((v) => !v)}>
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer({ language }) {
  const t = navCopy[language];
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-name">Alexandru <strong>Radita</strong></span>
          <SocialLinks />
        </div>
        <nav className="footer-links" aria-label="Footer">
          <Link to="/">{t.home}</Link>
          <Link to="/calendar">{t.season}</Link>
          <Link to="/partners">{t.partners}</Link>
          <Link to="/contact">{t.contact}</Link>
        </nav>
        <div className="footer-contact">
          <span className="footer-label">{t.enquiries}</span>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>
      <div className="container footer-base">
        © {new Date().getFullYear()} Alexandru Radita. {t.rights}
      </div>
    </footer>
  );
}

export default function App() {
  const [language, setLanguage] = useState(() => (localStorage.getItem('site-language') === 'ro' ? 'ro' : 'en'));

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem('site-language', language);
  }, [language]);

  return (
    <HashRouter>
      <ScrollToTop />
      <Navbar language={language} onLanguageChange={setLanguage} />
      <Routes>
        <Route path="/" element={<HomePage language={language} />} />
        <Route path="/calendar" element={<CalendarPage language={language} />} />
        <Route path="/partners" element={<PartnersPage language={language} />} />
        <Route path="/contact" element={<ContactPage language={language} />} />
        <Route path="/proposal" element={<LegacyProposalPage language={language} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer language={language} />
    </HashRouter>
  );
}
