import { SOCIALS } from '../data/partners';

export const icons = {
  Instagram: 'M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5Zm8.88 1.12a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z',
  TikTok: 'M14.5 3h2.1c.2 1.2.9 2.2 2 2.8.8.5 1.8.7 2.9.7V8a8 8 0 0 1-4.9-1.7v7.5a6.3 6.3 0 1 1-6.3-6.3c.4 0 .8 0 1.2.1v2a4.4 4.4 0 0 0-1.2-.2 4.4 4.4 0 1 0 4.4 4.4V3Z',
};

export default function SocialLinks() {
  return (
    <div className="socials">
      {SOCIALS.map((s) => (
        <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name} className="social-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[s.name]} /></svg>
        </a>
      ))}
    </div>
  );
}
