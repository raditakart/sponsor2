import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import { icons } from './SocialLinks';
import { SOCIAL_DATA_URL, SOCIAL_FEEDS } from '../data/partners';

const copy = {
  en: {
    eyebrow: 'Social',
    title: 'Most Viewed',
    intro: 'The most watched clips from the track, straight from TikTok and Instagram.',
    views: 'views',
    follow: 'Follow on',
    watch: 'Watch on',
    followers: 'followers',
    likes: 'likes',
  },
  ro: {
    eyebrow: 'Social media',
    title: 'Cele mai vizionate',
    intro: 'Cele mai urmărite clipuri de pe circuit, direct de pe TikTok și Instagram.',
    views: 'vizualizări',
    follow: 'Urmărește pe',
    watch: 'Vezi pe',
    followers: 'urmăritori',
    likes: 'aprecieri',
  },
};

const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
const fmt = (n) => compact.format(n);

// Merges the live stats from the social-data branch over the built-in fallback.
function useSocialFeeds() {
  const [feeds, setFeeds] = useState(SOCIAL_FEEDS);
  useEffect(() => {
    let cancelled = false;
    fetch(`${SOCIAL_DATA_URL}/social.json`, { cache: 'no-cache' })
      .then((res) => (res.ok ? res.json() : null))
      .then((live) => {
        if (cancelled || !live) return;
        setFeeds(SOCIAL_FEEDS.map((feed) => {
          const l = live[feed.key];
          if (!l) return feed;
          const videos = (l.videos ?? []).filter((v) => v.thumb).map((v) => ({ ...v, thumb: `${SOCIAL_DATA_URL}/${v.thumb}` }));
          return {
            ...feed,
            followers: l.followers ?? feed.followers,
            likes: l.likes ?? feed.likes,
            videos: videos.length ? videos : feed.videos,
          };
        }));
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);
  return feeds;
}

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="sv-icon"><path d={icons[name]} /></svg>
  );
}

export default function SocialVideos({ language = 'en' }) {
  const t = copy[language] ?? copy.en;
  const feeds = useSocialFeeds();
  const [platform, setPlatform] = useState(feeds[0].name);
  const feed = feeds.find((f) => f.name === platform);
  const audience = [['followers', feed.followers], ['likes', feed.likes]].filter(([, v]) => v != null);

  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-head-row">
          <Reveal>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="section-title">{t.title}</h2>
            <p className="sv-intro">{t.intro}</p>
          </Reveal>
          <div className="sv-tabs" role="tablist" aria-label={t.eyebrow}>
            {feeds.map((f) => (
              <button
                key={f.name}
                type="button"
                role="tab"
                aria-selected={f.name === platform}
                className={f.name === platform ? 'active' : ''}
                onClick={() => setPlatform(f.name)}
              >
                <Icon name={f.name} />
                {f.name}
              </button>
            ))}
          </div>
        </div>

        <div className={`sv-grid sv-${feed.name.toLowerCase()}`} role="tabpanel">
          {feed.videos.map((video, i) => (
            <Reveal key={video.id} className="sv-window" delay={i * 0.06}>
              <div className="sv-bar">
                <span className="sv-dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="sv-handle"><Icon name={feed.name} />{feed.handle}</span>
                <span className="sv-views">{fmt(video.views)} {t.views}</span>
              </div>
              <a
                className="sv-frame"
                href={feed.link(video.id)}
                target="_blank"
                rel="noreferrer"
                aria-label={`${t.watch} ${feed.name} · ${fmt(video.views)} ${t.views}`}
                style={{ '--thumb': `url(${video.thumb})` }}
              >
                <img src={video.thumb} alt="" loading="lazy" />
                <span className="sv-play" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg>
                </span>
                <span className="sv-watch">{t.watch} {feed.name} ↗</span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="sv-footer">
          <div className="sv-audience">
            {audience.map(([key, value]) => (
              <span key={key}><strong>{fmt(value)}</strong> {t[key]}</span>
            ))}
          </div>
          <a className="btn btn-ghost" href={feed.href} target="_blank" rel="noreferrer">
            {t.follow} {feed.name}
          </a>
        </div>
      </div>
    </section>
  );
}
